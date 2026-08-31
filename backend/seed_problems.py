import os
from app import create_app
from models import db
from models.problem import Problem, TestCase

raw_data = """

"""

def seed_db():
    app = create_app()
    with app.app_context():
        lines = raw_data.strip().split('\n')
        category = ""
        count = 0
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
            
            if line[0].isdigit() and ' ' in line and '.' in line.split(' ')[0]:
                category = line
                continue
                
            title = line
            desc = f"**Chủ đề:** {category}\n\n**Yêu cầu:**\n{title}\n\nViết chương trình giải quyết bài toán trên. Hãy đọc kỹ yêu cầu và xuất ra kết quả tương ứng."
            
            in_fmt = "Dữ liệu đầu vào tùy thuộc vào bài toán. Thông thường là các số nguyên hoặc chuỗi trên một hoặc nhiều dòng."
            out_fmt = "In ra kết quả theo yêu cầu của bài toán."
            constraints = "Thời gian thực thi: 1s. Giới hạn bộ nhớ: 128MB."
            
            # Simple test cases based on hints
            tc_in = "1 2"
            tc_out = "3"
            if "Hello World" in title:
                tc_in = ""
                tc_out = "Hello World"
            elif "tổng, hiệu" in title:
                tc_in = "10 5"
                tc_out = "15 5 50 2"
            elif "chữ nhật" in title:
                tc_in = "4 5"
                tc_out = "18 20"
            elif "tam giác" in title:
                tc_in = "3 4 5"
                tc_out = "12 6"
            
            p = Problem(
                title=title,
                description=desc,
                input_format=in_fmt,
                output_format=out_fmt,
                constraints=constraints,
                time_limit=1,
                memory_limit=128
            )
            db.session.add(p)
            db.session.commit()
            
            tc = TestCase(
                problem_id=p.id,
                input_data=tc_in,
                expected_output=tc_out,
                is_sample=True
            )
            db.session.add(tc)
            count += 1
            
        db.session.commit()
        print(f"Đã tạo thành công {count} bài tập!")

if __name__ == '__main__':
    seed_db()
