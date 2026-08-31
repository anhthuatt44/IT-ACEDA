from flask import Blueprint, jsonify, request
from models.problem import Problem, TestCase
from models import db
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from datetime import datetime
from models.contest import Contest, ContestRegistration
import os
import uuid
from werkzeug.utils import secure_filename

admin_bp = Blueprint('admin', __name__)

def _require_admin():
    """Returns (user_id, role) from JWT claims, or raises 403."""
    user_id = int(get_jwt_identity())
    claims = get_jwt()
    role = claims.get('role')
    return user_id, role

@admin_bp.route('/problems', methods=['POST'])
@jwt_required()
def add_problem():
    user_id, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403

    data = request.json
    new_problem = Problem(
        title=data.get('title'),
        description=data.get('description'),
        input_format=data.get('input_format'),
        output_format=data.get('output_format'),
        constraints=data.get('constraints'),
        difficulty=data.get('difficulty', 'Trung Bình'),
        time_limit=data.get('time_limit', 1),
        memory_limit=data.get('memory_limit', 128),
        creator_id=user_id
    )
    db.session.add(new_problem)
    db.session.commit()
    
    # Add test cases
    testcases = data.get('testcases', [])
    for tc in testcases:
        new_tc = TestCase(
            problem_id=new_problem.id,
            input_data=tc.get('input_data'),
            expected_output=tc.get('expected_output'),
            is_sample=tc.get('is_sample', False)
        )
        db.session.add(new_tc)
    
    db.session.commit()
    return jsonify(new_problem.to_dict()), 201

@admin_bp.route('/users', methods=['GET'])
@jwt_required()
def get_users():
    _, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403
    from models.user import User
    users = User.query.all()
    return jsonify([u.to_dict() for u in users])

@admin_bp.route('/submissions', methods=['GET'])
@jwt_required()
def get_submissions():
    _, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403
    from models.submission import Submission
    submissions = Submission.query.order_by(Submission.created_at.desc()).all()
    return jsonify([s.to_dict() for s in submissions])

@admin_bp.route('/problems', methods=['GET'])
@jwt_required()
def get_admin_problems():
    _, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403
    problems = Problem.query.all()
    return jsonify([p.to_dict() for p in problems])

@admin_bp.route('/problems/<int:problem_id>', methods=['PUT'])
@jwt_required()
def update_problem(problem_id):
    _, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403

    problem = Problem.query.get_or_404(problem_id)
    data = request.json
    
    problem.title = data.get('title', problem.title)
    problem.description = data.get('description', problem.description)
    problem.input_format = data.get('input_format', problem.input_format)
    problem.output_format = data.get('output_format', problem.output_format)
    problem.constraints = data.get('constraints', problem.constraints)
    problem.difficulty = data.get('difficulty', problem.difficulty)
    problem.time_limit = data.get('time_limit', problem.time_limit)
    problem.memory_limit = data.get('memory_limit', problem.memory_limit)
    
    # Update testcases: clear old and add new
    if 'testcases' in data:
        TestCase.query.filter_by(problem_id=problem.id).delete()
        for tc in data['testcases']:
            new_tc = TestCase(
                problem_id=problem.id,
                input_data=tc.get('input_data'),
                expected_output=tc.get('expected_output'),
                is_sample=tc.get('is_sample', False)
            )
            db.session.add(new_tc)
            
    db.session.commit()
    return jsonify(problem.to_dict())

@admin_bp.route('/contests', methods=['POST'])
@jwt_required()
def add_contest():
    user_id, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403

    data = request.json
    title = data.get('title')
    description = data.get('description')
    start_time_str = data.get('start_time')
    end_time_str = data.get('end_time')

    if not title or not start_time_str or not end_time_str:
        return jsonify({'message': 'Missing required fields'}), 400

    try:
        start_time = datetime.fromisoformat(start_time_str)
        end_time = datetime.fromisoformat(end_time_str)
    except ValueError:
        return jsonify({'message': 'Invalid datetime format'}), 400

    new_contest = Contest(
        title=title,
        description=description,
        start_time=start_time,
        end_time=end_time,
        creator_id=user_id
    )
    db.session.add(new_contest)
    db.session.commit()

    return jsonify(new_contest.to_dict()), 201

@admin_bp.route('/contests/<int:contest_id>/registrations', methods=['GET'])
@jwt_required()
def get_contest_registrations(contest_id):
    _, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403
    regs = ContestRegistration.query.filter_by(contest_id=contest_id).all()
    return jsonify([r.to_dict() for r in regs]), 200

@admin_bp.route('/upload-image', methods=['POST'])
@jwt_required()
def upload_image():
    user_id, role = _require_admin()
    if role != 'admin':
        return jsonify({'message': 'Forbidden'}), 403

    if 'image' not in request.files:
        return jsonify({'message': 'Không tìm thấy file ảnh'}), 400
        
    file = request.files['image']
    if file.filename == '':
        return jsonify({'message': 'Tên file rỗng'}), 400
        
    if file:
        filename = secure_filename(file.filename)
        # Sinh tên file duy nhất để tránh trùng lặp
        unique_filename = f"{uuid.uuid4().hex}_{filename}"
        
        # Thư mục lưu: backend/static/uploads
        basedir = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
        upload_folder = os.path.join(basedir, 'static', 'uploads')
        os.makedirs(upload_folder, exist_ok=True)
        
        file_path = os.path.join(upload_folder, unique_filename)
        file.save(file_path)
        
        # Trả về url có thể truy cập được từ frontend
        return jsonify({'url': f'/static/uploads/{unique_filename}'}), 200

    return jsonify({'message': 'Lỗi không xác định'}), 400
