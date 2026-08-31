import sys
import os
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from datetime import timedelta
from flask_cors import CORS
from models import db
from flask_jwt_extended import JWTManager
from routes.problems import problems_bp
from routes.auth import auth_bp
from routes.admin import admin_bp
from routes.contests import contests_bp
import os

def create_app():
    basedir = os.path.abspath(os.path.dirname(__file__))
    dist_dir = os.path.join(basedir, 'dist')
    
    app = Flask(__name__, static_folder=None)
    CORS(app)
    
    # Configure SQLite Database
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'data.sqlite')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = 'itaceda-super-secret-jwt-key-2024-change-in-prod'  # >= 32 bytes required
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=30)
    
    db.init_app(app)
    jwt = JWTManager(app)
    
    # Register blueprints
    app.register_blueprint(problems_bp, url_prefix='/api/problems')
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(contests_bp, url_prefix='/api/contests')
    
    # Serve Avatars from backend's static folder
    @app.route('/static/avatars/<path:filename>')
    def serve_avatars(filename):
        return send_from_directory(os.path.join(basedir, 'static', 'avatars'), filename)

    # Serve Uploaded Images from backend's static folder
    @app.route('/static/uploads/<path:filename>')
    def serve_uploads(filename):
        return send_from_directory(os.path.join(basedir, 'static', 'uploads'), filename)
    
    # Serve React App - catch-all for client-side routing
    @app.route('/', defaults={'path': ''})
    @app.route('/<path:path>')
    def serve(path):
        # Don't intercept API routes
        if path.startswith('api/'):
            from flask import abort
            abort(404)
        full_path = os.path.join(dist_dir, path)
        if path != "" and os.path.exists(full_path):
            return send_from_directory(dist_dir, path)
        else:
            return send_from_directory(dist_dir, 'index.html')

            
    # Create tables
    with app.app_context():
        from models.user import User
        from models.problem import Problem, TestCase
        from models.submission import Submission
        from models.contest import Contest, ContestRegistration
        db.create_all()
        
        # Seed default admin account
        if not User.query.filter_by(username='admin').first():
            admin_user = User(username='admin', role='admin')
            admin_user.set_password('123456')
            db.session.add(admin_user)
            db.session.commit()
            print("🚀 Default admin account created (username: admin, password: 123456)")
            
        # Seed initial data if empty
        from models.problem import Problem, TestCase
        if Problem.query.count() == 0:
            p = Problem(
                title="Giải phương trình",
                description="Cho phương trình có dạng: $(x - a)(x - b)(x - c) = 0$, với $a, b, c$ là các hằng số.\n\nYêu cầu: Cho ba số nguyên $a, b, c$, hãy đếm số nghiệm phân biệt của phương trình.",
                input_format="3 số nguyên $a, b, c$ cách nhau bằng kí tự khoảng trắng.",
                output_format="Ghi ra một số nguyên là số nghiệm phân biệt.",
                constraints="$|a|, |b|, |c| \\le 10^9$."
            )
            db.session.add(p)
            db.session.commit()
            
            tc1 = TestCase(problem_id=p.id, input_data="2 2 4\n", expected_output="2", is_sample=True)
            tc2 = TestCase(problem_id=p.id, input_data="1 2 3\n", expected_output="3", is_sample=True)
            db.session.add_all([tc1, tc2])
            db.session.commit()
            
    return app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
