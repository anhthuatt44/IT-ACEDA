from . import db

class Problem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    input_format = db.Column(db.Text, nullable=True)
    output_format = db.Column(db.Text, nullable=True)
    constraints = db.Column(db.Text, nullable=True)
    time_limit = db.Column(db.Integer, default=1) # seconds
    memory_limit = db.Column(db.Integer, default=128) # MB
    difficulty = db.Column(db.String(50), default="Trung Bình")
    creator_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    creator = db.relationship('User', foreign_keys=[creator_id])
    testcases = db.relationship('TestCase', backref='problem', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'difficulty': self.difficulty,
            'input_format': self.input_format,
            'output_format': self.output_format,
            'constraints': self.constraints,
            'time_limit': self.time_limit,
            'memory_limit': self.memory_limit,
            'creator': self.creator.to_dict() if self.creator else None,
            'testcases': [tc.to_dict() for tc in self.testcases]
        }

class TestCase(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    problem_id = db.Column(db.Integer, db.ForeignKey('problem.id'), nullable=False)
    input_data = db.Column(db.Text, nullable=False)
    expected_output = db.Column(db.Text, nullable=False)
    is_sample = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            'id': self.id,
            'input_data': self.input_data,
            'expected_output': self.expected_output,
            'is_sample': self.is_sample
        }
