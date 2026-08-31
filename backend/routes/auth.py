from flask import Blueprint, jsonify, request
from models.user import User
from models import db
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity, get_jwt

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    role = 'student' # Force all new registrations to be student

    if User.query.filter_by(username=username).first():
        return jsonify({'message': 'Username already exists'}), 400

    new_user = User(username=username, role=role)
    new_user.set_password(password)
    
    db.session.add(new_user)
    db.session.commit()

    return jsonify({'message': 'User registered successfully'}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    user = User.query.filter_by(username=username).first()
    if not user or not user.check_password(password):
        return jsonify({'message': 'Invalid credentials'}), 401

    access_token = create_access_token(
        identity=str(user.id),
        additional_claims={'username': user.username, 'role': user.role, 'avatar_url': user.avatar_url}
    )
    return jsonify({'token': access_token, 'user': user.to_dict()}), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    user_id = int(get_jwt_identity())
    claims = get_jwt()
    return jsonify({
        'id': user_id,
        'username': claims.get('username'),
        'role': claims.get('role'),
        'avatar_url': claims.get('avatar_url')
    }), 200

import os
import uuid
from werkzeug.utils import secure_filename

@auth_bp.route('/avatar', methods=['POST'])
@jwt_required()
def upload_avatar():
    current_user_id = int(get_jwt_identity())
    user = User.query.get(current_user_id)
    if not user:
        return jsonify({'message': 'User not found'}), 404

    if 'avatar' not in request.files:
        return jsonify({'message': 'No file part'}), 400
    
    file = request.files['avatar']
    if file.filename == '':
        return jsonify({'message': 'No selected file'}), 400
        
    if file:
        filename = secure_filename(file.filename)
        ext = filename.rsplit('.', 1)[1].lower() if '.' in filename else 'png'
        new_filename = f"{uuid.uuid4().hex}.{ext}"
        
        # Save file to static/avatars
        basedir = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
        avatar_path = os.path.join(basedir, 'static', 'avatars', new_filename)
        file.save(avatar_path)
        
        # Update user
        avatar_url = f"/static/avatars/{new_filename}"
        user.avatar_url = avatar_url
        db.session.commit()
        
        # Generate new token
        access_token = create_access_token(
            identity=str(user.id),
            additional_claims={'username': user.username, 'role': user.role, 'avatar_url': user.avatar_url}
        )
        return jsonify({'message': 'Avatar updated', 'avatar_url': avatar_url, 'token': access_token}), 200

@auth_bp.route('/leaderboard', methods=['GET'])
def leaderboard():
    from models.submission import Submission
    users = User.query.all()
    rankings = []
    for u in users:
        # Count unique accepted problems
        accepted_submissions = Submission.query.filter_by(user_id=u.id, status='Accepted').all()
        solved_problem_ids = set(s.problem_id for s in accepted_submissions)
        
        # Optionally, sum up time or other metrics for tie breaking, but for now just score
        rankings.append({
            'user': u.to_dict(),
            'score': len(solved_problem_ids)
        })
        
    # Sort by score descending
    rankings.sort(key=lambda x: x['score'], reverse=True)
    return jsonify(rankings), 200
