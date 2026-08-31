from flask import Blueprint, jsonify, request
from models.problem import Problem, TestCase
from models import db
from execution.runner import run_code
from flask_jwt_extended import jwt_required, get_jwt_identity

problems_bp = Blueprint('problems', __name__)

@problems_bp.route('/', methods=['GET'])
def get_problems():
    problems = Problem.query.all()
    return jsonify([p.to_dict() for p in problems])

@problems_bp.route('/<int:problem_id>', methods=['GET'])
def get_problem(problem_id):
    problem = Problem.query.get_or_404(problem_id)
    return jsonify(problem.to_dict())

@problems_bp.route('/<int:problem_id>/submit', methods=['POST'])
@jwt_required()
def submit_code(problem_id):
    current_user_id = int(get_jwt_identity())
    data = request.json
    language = data.get('language')
    source_code = data.get('source_code')
    
    problem = Problem.query.get_or_404(problem_id)
    # Get all test cases for this problem
    test_cases = [tc.to_dict() for tc in problem.testcases]
    
    custom_tc = data.get('custom_testcases', [])
    for ctc in custom_tc:
        test_cases.append({
            'input_data': ctc.get('input_data', ''),
            'expected_output': ctc.get('expected_output', '')
        })
    
    # Run code
    results = run_code(language, source_code, test_cases, time_limit=problem.time_limit)
    
    # Determine overall status (simplified)
    overall_status = "Accepted"
    for res in results:
        if res.get('status') != "AC":
            overall_status = res.get('status')
            break
            
    # Save submission
    from models.submission import Submission
    sub = Submission(
        user_id=current_user_id,
        problem_id=problem.id,
        language=language,
        source_code=source_code,
        status=overall_status
    )
    db.session.add(sub)
    db.session.commit()
    
    return jsonify({'results': results, 'submission_id': sub.id, 'status': overall_status})


