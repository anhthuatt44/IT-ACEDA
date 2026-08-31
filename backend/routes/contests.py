from flask import Blueprint, jsonify, request
from models.contest import Contest, ContestRegistration
from models import db
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime

contests_bp = Blueprint('contests', __name__)

@contests_bp.route('/', methods=['GET'])
@jwt_required(optional=True)
def get_contests():
    contests = Contest.query.order_by(Contest.start_time.asc()).all()
    
    current_user_id = get_jwt_identity()
    registered_contest_ids = set()
    if current_user_id:
        current_user_id = int(current_user_id)
        regs = ContestRegistration.query.filter_by(user_id=current_user_id).all()
        registered_contest_ids = {r.contest_id for r in regs}
        
    result = []
    # Use datetime.now() because admin enters local time in datetime-local inputs
    now = datetime.now()
    for c in contests:
        c_dict = c.to_dict()
        # Calculate status
        if now < c.start_time:
            status = 'upcoming'
        elif now <= c.end_time:
            status = 'active'
        else:
            status = 'ended'
        c_dict['status'] = status
        c_dict['is_registered'] = c.id in registered_contest_ids
        result.append(c_dict)
        
    return jsonify(result), 200

@contests_bp.route('/<int:contest_id>/register', methods=['POST'])
@jwt_required()
def register_contest(contest_id):
    current_user_id = int(get_jwt_identity())
    contest = Contest.query.get_or_404(contest_id)
    
    # Check if contest has already ended
    now = datetime.now()
    if now > contest.end_time:
        return jsonify({'message': 'Cuộc thi đã kết thúc, không thể đăng ký'}), 400
        
    # Check if already registered
    existing_reg = ContestRegistration.query.filter_by(contest_id=contest.id, user_id=current_user_id).first()
    if existing_reg:
        return jsonify({'message': 'Bạn đã đăng ký cuộc thi này rồi'}), 400
        
    reg = ContestRegistration(contest_id=contest.id, user_id=current_user_id)
    db.session.add(reg)
    db.session.commit()
    
    return jsonify(reg.to_dict()), 201
