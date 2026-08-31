import os
from app import create_app
from models import db
from models.problem import Problem, TestCase
import openpyxl

def import_from_excel(filepath):
    app = create_app()
    with app.app_context():
        wb = openpyxl.load_workbook(filepath)
        sheet = wb.active

        count = 0
        # Bỏ qua dòng đầu tiên (Header)
        for row in sheet.iter_rows(min_row=2, values_only=True):
            if not row[0]: # Nếu Title trống thì bỏ qua
                continue

            title = row[0]
            difficulty = row[1] if row[1] else "Trung Bình"
            description = row[2] if row[2] else "Chưa có mô tả"
            input_format = row[3] if row[3] else ""
            output_format = row[4] if row[4] else ""
            constraints = row[5] if row[5] else ""
            
            try:
                time_limit = int(row[6]) if row[6] else 1
            except:
                time_limit = 1
                
            try:
                memory_limit = int(row[7]) if row[7] else 128
            except:
                memory_limit = 128

            sample_input = row[8]
            sample_output = row[9]
            hidden_input = row[10]
            hidden_output = row[11]

            # 1. Tạo Problem
            p = Problem(
                title=title,
                description=description,
                difficulty=difficulty,
                input_format=input_format,
                output_format=output_format,
                constraints=constraints,
                time_limit=time_limit,
                memory_limit=memory_limit
            )
            db.session.add(p)
            db.session.flush() # Để lấy p.id

            # 2. Thêm Sample TestCase
            if sample_input is not None and sample_output is not None:
                tc_sample = TestCase(
                    problem_id=p.id,
                    input_data=str(sample_input),
                    expected_output=str(sample_output),
                    is_sample=True
                )
                db.session.add(tc_sample)

            # 3. Thêm Hidden TestCase
            if hidden_input is not None and hidden_output is not None:
                tc_hidden = TestCase(
                    problem_id=p.id,
                    input_data=str(hidden_input),
                    expected_output=str(hidden_output),
                    is_sample=False
                )
                db.session.add(tc_hidden)
            
            count += 1

        db.session.commit()
        print(f"Da import thanh cong {count} bai tap tu file Excel vao Database!")

if __name__ == '__main__':
    excel_file = 'Danh_Sach_Bai_Tap_Hoan_Thien.xlsx'
    if os.path.exists(excel_file):
        import_from_excel(excel_file)
    else:
        print(f"❌ Không tìm thấy file {excel_file}")
