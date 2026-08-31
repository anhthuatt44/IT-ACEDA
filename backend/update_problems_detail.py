import os
import re
from app import create_app
from models import db
from models.problem import Problem, TestCase

def smart_generate(title):
    t_lower = title.lower()
    
    # Defaults
    desc = f"**Nhiệm vụ:**\nViết chương trình giải quyết bài toán: **{title}**.\n\nHãy phân tích yêu cầu cẩn thận, xác định kiểu dữ liệu của biến đầu vào và in ra kết quả một cách chính xác."
    in_fmt = "Dữ liệu đầu vào (tùy thuộc vào bài toán)."
    out_fmt = "In ra kết quả theo yêu cầu."
    tc_in = "10"
    tc_out = "Kết quả phụ thuộc bài toán"

    # 1. Nhập xuất & Biến & Toán học cơ bản
    if "hello world" in t_lower:
        desc = "Hãy viết chương trình in ra màn hình dòng chữ `Hello World`."
        in_fmt = "Không có dữ liệu đầu vào."
        out_fmt = "In ra chính xác chuỗi `Hello World`."
        tc_in = ""
        tc_out = "Hello World"
    elif "tổng, hiệu, tích, thương" in t_lower:
        desc = "Nhập vào 2 số nguyên $a$ và $b$. Hãy tính tổng, hiệu, tích, thương (lấy phần nguyên) của chúng."
        in_fmt = "Một dòng chứa hai số nguyên $a$ và $b$ ($1 \\le a, b \\le 1000$), cách nhau bởi khoảng trắng."
        out_fmt = "In ra 4 số tương ứng: tổng, hiệu, tích, thương, cách nhau bởi khoảng trắng."
        tc_in = "10 3"
        tc_out = "13 7 30 3"
    elif "chu vi và diện tích hình chữ nhật" in t_lower:
        desc = "Nhập vào chiều dài $a$ và chiều rộng $b$ của hình chữ nhật. Hãy tính chu vi và diện tích."
        in_fmt = "Một dòng chứa hai số nguyên $a$ và $b$ ($1 \\le a, b \\le 1000$)."
        out_fmt = "In ra chu vi và diện tích, cách nhau bởi khoảng trắng."
        tc_in = "4 5"
        tc_out = "18 20"
    elif "chu vi và diện tích hình tròn" in t_lower:
        desc = "Nhập vào bán kính $r$ của hình tròn. Tính chu vi và diện tích (lấy $\pi = 3.14$). In ra với 2 chữ số thập phân."
        in_fmt = "Một số nguyên dương $r$."
        out_fmt = "Chu vi và diện tích, cách nhau khoảng trắng (làm tròn 2 chữ số)."
        tc_in = "5"
        tc_out = "31.40 78.50"
    elif "tam giác (áp dụng công thức heron)" in t_lower:
        desc = "Nhập vào 3 cạnh $a, b, c$ của tam giác. Tính chu vi và diện tích bằng công thức Heron. (Làm tròn 2 chữ số)"
        in_fmt = "Ba số nguyên dương $a, b, c$."
        out_fmt = "Chu vi và diện tích, cách nhau khoảng trắng."
        tc_in = "3 4 5"
        tc_out = "12 6.00"
    elif "nhiệt độ từ độ c sang độ f" in t_lower or "chuyển đổi nhiệt độ" in t_lower:
        desc = "Chuyển đổi nhiệt độ từ độ C sang độ F. Công thức: $F = C \\times 1.8 + 32$."
        in_fmt = "Một số thực hoặc số nguyên biểu diễn nhiệt độ C."
        out_fmt = "Một số thực biểu diễn độ F (làm tròn 1 chữ số thập phân)."
        tc_in = "30"
        tc_out = "86.0"
    elif "hoán đổi giá trị hai biến số" in t_lower or "hoán đổi giá trị" in t_lower:
        desc = "Nhập 2 số nguyên $a$ và $b$. Hoán đổi giá trị của chúng và in ra."
        in_fmt = "Hai số nguyên $a, b$."
        out_fmt = "Hai số $a, b$ sau khi hoán đổi."
        tc_in = "5 10"
        tc_out = "10 5"
    elif "điểm trung bình của 3 môn học" in t_lower or "điểm trung bình" in t_lower:
        desc = "Nhập vào điểm 3 môn Toán, Lý, Hóa. Tính điểm trung bình (làm tròn 2 chữ số)."
        in_fmt = "Ba số thực biểu diễn điểm 3 môn."
        out_fmt = "Điểm trung bình."
        tc_in = "7.5 8.0 9.0"
        tc_out = "8.17"
    elif "chữ số hàng đơn vị" in t_lower:
        desc = "Cho một số nguyên dương $N$. Tìm chữ số hàng đơn vị của nó."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "Một chữ số nguyên."
        tc_in = "123456"
        tc_out = "6"
    elif "lãi kép ngân hàng" in t_lower:
        desc = "Tính tiền lãi kép ngân hàng: Số tiền gốc $P$, lãi suất năm $r$ (thập phân), thời gian $t$ năm. Tính tổng số tiền nhận được $A = P(1 + r)^t$ (làm tròn 2 chữ số)."
        in_fmt = "Ba số: $P$ (nguyên), $r$ (thực), $t$ (nguyên) trên 1 dòng."
        out_fmt = "Tổng số tiền $A$."
        tc_in = "1000 0.05 2"
        tc_out = "1102.50"
    elif "ngày thành số năm, số tuần và số ngày lẻ" in t_lower or "chuyển đổi tổng số ngày" in t_lower:
        desc = "Nhập vào tổng số ngày $N$. Chuyển đổi thành số năm, số tuần và số ngày lẻ (giả sử 1 năm = 365 ngày)."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "Số năm, số tuần, số ngày lẻ cách nhau bởi khoảng trắng."
        tc_in = "375"
        tc_out = "1 1 3"
    elif "khoảng cách tọa độ giữa 2 điểm" in t_lower:
        desc = "Tính khoảng cách giữa 2 điểm $A(x_1, y_1)$ và $B(x_2, y_2)$ trong mặt phẳng 2D. (Làm tròn 2 chữ số)."
        in_fmt = "Bốn số nguyên $x_1, y_1, x_2, y_2$ trên 1 dòng."
        out_fmt = "Khoảng cách giữa hai điểm."
        tc_in = "0 0 3 4"
        tc_out = "5.00"
    elif "thể tích và diện tích bề mặt của hình cầu" in t_lower:
        desc = "Tính thể tích $V = \\frac{4}{3}\\pi r^3$ và diện tích bề mặt $S = 4\\pi r^2$ của hình cầu bán kính $r$ (lấy $\\pi = 3.14$, làm tròn 2 chữ số)."
        in_fmt = "Một số nguyên dương bán kính $r$."
        out_fmt = "Thể tích và diện tích bề mặt, cách nhau khoảng trắng."
        tc_in = "3"
        tc_out = "113.04 113.04"
    elif "thể tích hình trụ tròn" in t_lower:
        desc = "Tính thể tích hình trụ tròn bán kính đáy $r$ và chiều cao $h$. Công thức $V = \\pi r^2 h$ (lấy $\\pi = 3.14$, làm tròn 2 chữ số)."
        in_fmt = "Hai số nguyên dương $r$ và $h$."
        out_fmt = "Thể tích hình trụ."
        tc_in = "3 5"
        tc_out = "141.30"
    elif "chỉ số khối cơ thể (bmi)" in t_lower:
        desc = "Tính BMI = $cân\\_nặng / chiều\\_cao^2$ (cân nặng tính bằng kg, chiều cao tính bằng mét). In ra BMI làm tròn 2 chữ số và phân loại: BMI < 18.5 in `Thieu can`, 18.5 <= BMI < 25 in `Binh thuong`, 25 <= BMI < 30 in `Thua can`, BMI >= 30 in `Beo phi`."
        in_fmt = "Hai số: Cân nặng (thực) và Chiều cao (thực, mét) cách nhau khoảng trắng."
        out_fmt = "Giá trị BMI và phân loại cách nhau khoảng trắng."
        tc_in = "70 1.75"
        tc_out = "22.86 Binh thuong"

    # 2. Cấu trúc rẽ nhánh (If/Else, Switch)
    elif "chẵn hay số lẻ" in t_lower or "chẵn hay lẻ" in t_lower:
        desc = "Kiểm tra số nguyên $N$ là chẵn hay lẻ."
        in_fmt = "Một số nguyên $N$."
        out_fmt = "In ra `CHAN` hoặc `LE`."
        tc_in = "15"
        tc_out = "LE"
    elif "số lớn nhất trong 2 số" in t_lower:
        desc = "Cho 2 số nguyên $a$ và $b$. Tìm số lớn nhất."
        in_fmt = "Hai số nguyên $a$ và $b$."
        out_fmt = "Số lớn nhất."
        tc_in = "15 25"
        tc_out = "25"
    elif "số lớn nhất trong 3 số" in t_lower:
        desc = "Cho 3 số nguyên $a$, $b$, $c$. Tìm số lớn nhất."
        in_fmt = "Ba số nguyên cách nhau khoảng trắng."
        out_fmt = "Số lớn nhất."
        tc_in = "10 20 15"
        tc_out = "20"
    elif "năm nhuận" in t_lower:
        desc = "Kiểm tra năm $Y$ có phải là năm nhuận hay không. Năm nhuận là năm chia hết cho 400 hoặc chia hết cho 4 nhưng không chia hết cho 100."
        in_fmt = "Một số nguyên dương $Y$."
        out_fmt = "In `YES` nếu là năm nhuận, ngược lại in `NO`."
        tc_in = "2024"
        tc_out = "YES"
    elif "số âm, số dương hay số không" in t_lower:
        desc = "Kiểm tra một số nguyên $N$ là âm (`AM`), dương (`DUONG`) hay bằng 0 (`KHONG`)."
        in_fmt = "Một số nguyên $N$."
        out_fmt = "In ra `AM`, `DUONG`, hoặc `KHONG`."
        tc_in = "-5"
        tc_out = "AM"
    elif "nguyên âm hay phụ âm" in t_lower:
        desc = "Nhập vào một ký tự chữ cái (không phân biệt hoa thường). Kiểm tra xem nó là nguyên âm hay phụ âm."
        in_fmt = "Một ký tự chữ cái."
        out_fmt = "In `NGUYEN AM` hoặc `PHU AM`."
        tc_in = "e"
        tc_out = "NGUYEN AM"
    elif "tam giác hợp lệ" in t_lower:
        desc = "Nhập 3 số nguyên dương $a, b, c$. Kiểm tra xem chúng có thể tạo thành một tam giác hợp lệ hay không (tổng 2 cạnh bất kỳ lớn hơn cạnh còn lại)."
        in_fmt = "Ba số nguyên dương cách nhau khoảng trắng."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "3 4 5"
        tc_out = "YES"
    elif "phân loại tam giác" in t_lower:
        desc = "Nhập 3 cạnh tam giác $a, b, c$. Phân loại: tam giác đều (`DEU`), cân (`CAN`), vuông (`VUONG`), hoặc thường (`THUONG`)."
        in_fmt = "Ba số nguyên dương."
        out_fmt = "Tên loại tam giác."
        tc_in = "3 3 3"
        tc_out = "DEU"
    elif "phương trình bậc nhất" in t_lower:
        desc = "Giải phương trình bậc nhất $ax + b = 0$."
        in_fmt = "Hai số thực $a, b$."
        out_fmt = "Nghiệm của phương trình (làm tròn 2 chữ số) hoặc in `VO NGHIEM` / `VO SO NGHIEM`."
        tc_in = "2 -4"
        tc_out = "2.00"
    elif "phương trình bậc hai" in t_lower:
        desc = "Giải phương trình bậc hai $ax^2 + bx + c = 0$. In ra nghiệm lớn trước, nghiệm nhỏ sau (nếu có 2 nghiệm phân biệt), làm tròn 2 chữ số."
        in_fmt = "Ba số thực $a, b, c$ cách nhau khoảng trắng."
        out_fmt = "Các nghiệm tương ứng."
        tc_in = "1 -5 6"
        tc_out = "3.00 2.00"
    elif "xếp loại học lực" in t_lower:
        desc = "Xếp loại học lực dựa trên điểm trung bình $DTB$: $DTB \\ge 8.5$: `A`, $7.0 \\le DTB < 8.5$: `B`, $5.5 \\le DTB < 7.0$: `C`, $4.0 \\le DTB < 5.5$: `D`, $DTB < 4.0$: `F`."
        in_fmt = "Một số thực điểm trung bình."
        out_fmt = "Ký tự xếp loại."
        tc_in = "8.5"
        tc_out = "A"
    elif "in hoa, in thường, số hay ký tự đặc biệt" in t_lower:
        desc = "Kiểm tra một ký tự nhập vào là chữ in hoa (`HOA`), chữ in thường (`THUONG`), chữ số (`SO`) hay ký tự đặc biệt (`DAC BIET`)."
        in_fmt = "Một ký tự."
        out_fmt = "Kết quả phân loại."
        tc_in = "A"
        tc_out = "HOA"
    elif "máy tính cầm tay cơ bản" in t_lower:
        desc = "Thực hiện phép tính cơ bản giữa hai số thực $a$ và $b$ với toán tử $op$ (+, -, *, /) theo định dạng: `a op b`. Kết quả làm tròn 2 chữ số."
        in_fmt = "Một số thực, một ký tự phép toán, một số thực cách nhau bởi khoảng trắng."
        out_fmt = "Kết quả phép tính."
        tc_in = "5 + 10"
        tc_out = "15.00"
    elif "thế kỷ" in t_lower:
        desc = "Nhập một năm bất kỳ. In ra năm đó thuộc thế kỷ nào."
        in_fmt = "Một số nguyên dương."
        out_fmt = "Số thế kỷ."
        tc_in = "1999"
        tc_out = "20"
    elif "chia hết cho 3 và 5" in t_lower:
        desc = "Kiểm tra xem một số nguyên $N$ có chia hết cho cả 3 và 5 hay không."
        in_fmt = "Một số nguyên $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "15"
        tc_out = "YES"

    # 3. Vòng lặp cơ bản (For, While, Do-While)
    elif "in các số nguyên từ 1 đến n" in t_lower:
        desc = "In ra tất cả các số nguyên từ $1$ đến $N$ cách nhau bởi khoảng trắng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy số tương ứng."
        tc_in = "5"
        tc_out = "1 2 3 4 5"
    elif "in các số nguyên từ n ngược về 1" in t_lower:
        desc = "In ra các số nguyên từ $N$ ngược về $1$ cách nhau bởi khoảng trắng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy số tương ứng."
        tc_in = "5"
        tc_out = "5 4 3 2 1"
    elif "in các số chẵn trong khoảng từ 1 đến n" in t_lower:
        desc = "In ra các số chẵn trong khoảng từ $1$ đến $N$ cách nhau khoảng trắng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy số tương ứng."
        tc_in = "10"
        tc_out = "2 4 6 8 10"
    elif "in các số lẻ trong khoảng từ 1 đến n" in t_lower:
        desc = "In ra các số lẻ trong khoảng từ $1$ đến $N$ cách nhau khoảng trắng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy số tương ứng."
        tc_in = "10"
        tc_out = "1 3 5 7 9"
    elif "tính tổng các số từ 1 đến n" in t_lower:
        desc = "Tính tổng các số nguyên liên tiếp từ $1$ đến $N$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Tổng tương ứng."
        tc_in = "5"
        tc_out = "15"
    elif "tổng bình phương các số từ 1 đến n" in t_lower:
        desc = "Tính tổng các bình phương từ $1^2 + 2^2 + ... + N^2$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Tổng tương ứng."
        tc_in = "4"
        tc_out = "30"
    elif "tổng các số chẵn trong khoảng từ 1 đến n" in t_lower:
        desc = "Tính tổng toàn bộ các số chẵn nằm trong khoảng từ $1$ đến $N$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Tổng chẵn."
        tc_in = "10"
        tc_out = "30"
    elif "tính giai thừa" in t_lower:
        desc = "Tính giai thừa của số nguyên dương $N$ ($N!$)."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Giá trị của $N!$."
        tc_in = "5"
        tc_out = "120"
    elif "bảng cửu chương" in t_lower and "của một số" in t_lower:
        desc = "In bảng cửu chương của số nguyên $N$."
        in_fmt = "Số nguyên $N$."
        out_fmt = "In ra 10 dòng, định dạng `N x i = kết_quả`."
        tc_in = "5"
        tc_out = "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50"
    elif "bảng cửu chương từ 1 đến 10" in t_lower:
        desc = "In toàn bộ bảng cửu chương từ 1 đến 10. Giữa các bảng cách nhau 1 dòng trống."
        in_fmt = "Không có dữ liệu đầu vào."
        out_fmt = "Bảng cửu chương từ 1 đến 10."
        tc_in = ""
        tc_out = "Generic output"
    elif "đếm số lượng chữ số" in t_lower:
        desc = "Đếm số lượng các chữ số của một số nguyên dương $N$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Số lượng chữ số."
        tc_in = "12345"
        tc_out = "5"
    elif "tổng các chữ số" in t_lower:
        desc = "Tính tổng các chữ số của một số nguyên dương $N$."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "Tổng các chữ số."
        tc_in = "12345"
        tc_out = "15"
    elif "đảo ngược" in t_lower and "số nguyên" in t_lower:
        desc = "Đảo ngược các chữ số của số nguyên dương $N$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Số đảo ngược."
        tc_in = "12345"
        tc_out = "54321"
    elif "đối xứng" in t_lower and "số" in t_lower:
        desc = "Kiểm tra xem số nguyên dương $N$ có đối xứng (Palindrome) hay không."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "12321"
        tc_out = "YES"
    elif "đầu tiên" in t_lower and "chữ số" in t_lower:
        desc = "Tìm chữ số đầu tiên (ở hàng cao nhất) của số nguyên dương $N$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Chữ số đầu tiên."
        tc_in = "5678"
        tc_out = "5"

    # 4. Thuật toán số học cơ bản
    elif "số nguyên tố" in t_lower and "kiểm tra" in t_lower:
        desc = "Kiểm tra số nguyên $N$ có phải là số nguyên tố không."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "In `YES` nếu là nguyên tố, ngược lại in `NO`."
        tc_in = "17"
        tc_out = "YES"
    elif "số nguyên tố từ 1 đến n" in t_lower:
        desc = "In ra tất cả các số nguyên tố nhỏ hơn hoặc bằng $N$ cách nhau bởi khoảng trắng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy các số nguyên tố."
        tc_in = "15"
        tc_out = "2 3 5 7 11 13"
    elif "số nguyên tố thứ n" in t_lower:
        desc = "Tìm số nguyên tố thứ $N$ (bắt đầu từ số nguyên tố thứ 1 là 2, thứ 2 là 3,...)."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Giá trị số nguyên tố thứ N."
        tc_in = "5"
        tc_out = "11"
    elif "hoàn thiện" in t_lower and "kiểm tra" in t_lower:
        desc = "Kiểm tra số nguyên dương $N$ có phải là số hoàn thiện (tổng các ước thực sự bằng chính nó) không."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "6"
        tc_out = "YES"
    elif "hoàn thiện từ 1 đến n" in t_lower:
        desc = "In tất cả các số hoàn thiện nhỏ hơn hoặc bằng $N$ cách nhau khoảng trắng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy các số hoàn thiện."
        tc_in = "30"
        tc_out = "6 28"
    elif "armstrong" in t_lower:
        desc = "Kiểm tra số nguyên dương $N$ có phải số Armstrong (tổng lũy thừa bậc k của các chữ số bằng chính nó, với k là số lượng chữ số) không."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "153"
        tc_out = "YES"
    elif "ước chung lớn nhất" in t_lower:
        desc = "Tìm ước chung lớn nhất (ƯCLN / GCD) của hai số nguyên dương $a$ và $b$."
        in_fmt = "Hai số nguyên dương $a, b$."
        out_fmt = "ƯCLN."
        tc_in = "12 18"
        tc_out = "6"
    elif "bội chung nhỏ nhất" in t_lower:
        desc = "Tìm bội chung nhỏ nhất (BCNN / LCM) của hai số nguyên dương $a$ và $b$."
        in_fmt = "Hai số nguyên dương $a, b$."
        out_fmt = "BCNN."
        tc_in = "12 18"
        tc_out = "36"
    elif "dãy số fibonacci" in t_lower:
        desc = "In dãy số Fibonacci có $N$ phần tử đầu tiên."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Dãy Fibonacci cách nhau khoảng trắng."
        tc_in = "6"
        tc_out = "0 1 1 2 3 5"
    elif "thuộc dãy fibonacci" in t_lower:
        desc = "Kiểm tra một số nguyên dương $N$ có nằm trong dãy Fibonacci không."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "8"
        tc_out = "YES"
    elif "strong" in t_lower:
        desc = "Kiểm tra số Strong (tổng giai thừa các chữ số bằng chính nó) ví dụ $145 = 1! + 4! + 5!$."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "145"
        tc_out = "YES"
    elif "lũy thừa a^b" in t_lower:
        desc = "Tính lũy thừa $a^b$ với $a, b$ là các số nguyên dương."
        in_fmt = "Hai số nguyên dương $a$ và $b$."
        out_fmt = "Kết quả lũy thừa."
        tc_in = "2 5"
        tc_out = "32"
    elif "chữ số 0 ở tận cùng" in t_lower:
        desc = "Đếm số lượng chữ số 0 liên tiếp ở tận cùng của giai thừa $N!$."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Số lượng chữ số 0."
        tc_in = "10"
        tc_out = "2"
    elif "chính phương" in t_lower:
        desc = "Kiểm tra xem số nguyên dương $N$ có phải là số chính phương hay không."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "16"
        tc_out = "YES"
    elif "thừa số nguyên tố" in t_lower:
        desc = "Phân tích một số nguyên dương $N$ ra các thừa số nguyên tố, in ra các thừa số sắp xếp tăng dần cách nhau khoảng trắng."
        in_fmt = "Một số nguyên dương $N$."
        out_fmt = "Các thừa số nguyên tố."
        tc_in = "60"
        tc_out = "2 2 3 5"

    # 5. Bài tập vẽ hình (Pattern Printing)
    elif "vẽ hình vuông đặc" in t_lower:
        desc = "Vẽ hình vuông đặc kích thước $N \\times N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Hình vuông bằng `*`."
        tc_in = "3"
        tc_out = "***\n***\n***"
    elif "vẽ tam giác vuông đặc" in t_lower:
        desc = "Vẽ tam giác vuông đặc chiều cao $N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Tam giác vuông bằng `*`."
        tc_in = "4"
        tc_out = "*\n**\n***\n****"
    elif "vẽ tam giác vuông ngược" in t_lower:
        desc = "Vẽ tam giác vuông ngược chiều cao $N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Tam giác vuông ngược."
        tc_in = "4"
        tc_out = "****\n***\n**\n*"
    elif "kim tự tháp (tam giác cân)" in t_lower:
        desc = "Vẽ kim tự tháp (tam giác cân) chiều cao $N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Kim tự tháp tương ứng."
        tc_in = "3"
        tc_out = "  *\n ***\n*****"
    elif "kim tự tháp ngược" in t_lower:
        desc = "Vẽ kim tự tháp ngược chiều cao $N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Kim tự tháp ngược."
        tc_in = "3"
        tc_out = "*****\n ***\n  *"
    elif "hình thoi đặc" in t_lower:
        desc = "Vẽ hình thoi đặc bán kính hoặc nửa chiều cao $N$ bằng ký tự `*` (tổng chiều cao $2N-1$)."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Hình thoi đặc."
        tc_in = "3"
        tc_out = "  *\n ***\n*****\n ***\n  *"
    elif "hình vuông rỗng" in t_lower:
        desc = "Vẽ hình vuông rỗng kích thước $N \\times N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Hình vuông rỗng."
        tc_in = "4"
        tc_out = "****\n*  *\n*  *\n****"
    elif "tam giác vuông rỗng" in t_lower:
        desc = "Vẽ tam giác vuông rỗng chiều cao $N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Tam giác vuông rỗng."
        tc_in = "4"
        tc_out = "*\n**\n* *\n****"
    elif "tăng dần: 1, 12, 123" in t_lower:
        desc = "In ra mẫu số tăng dần có chiều cao $N$."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Mẫu số tăng dần."
        tc_in = "4"
        tc_out = "1\n12\n123\n1234"
    elif "lặp lại: 1, 22, 333" in t_lower:
        desc = "In ra mẫu số lặp lại có chiều cao $N$."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Mẫu số lặp lại."
        tc_in = "4"
        tc_out = "1\n22\n333\n4444"
    elif "floyd" in t_lower:
        desc = "In tam giác Floyd có chiều cao $N$."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Tam giác Floyd."
        tc_in = "4"
        tc_out = "1\n2 3\n4 5 6\n7 8 9 10"
    elif "pascal" in t_lower:
        desc = "In tam giác Pascal có chiều cao $N$."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Tam giác Pascal."
        tc_in = "4"
        tc_out = "1\n1 1\n1 2 1\n1 3 3 1"
    elif "chữ cái tăng dần" in t_lower:
        desc = "In mẫu chữ cái tăng dần có chiều cao $N$."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Mẫu chữ cái."
        tc_in = "4"
        tc_out = "A\nAB\nABC\nABCD"
    elif "kim tự tháp rỗng" in t_lower:
        desc = "Vẽ kim tự tháp rỗng chiều cao $N$ bằng ký tự `*`."
        in_fmt = "Số nguyên $N$."
        out_fmt = "Kim tự tháp rỗng."
        tc_in = "3"
        tc_out = "  *\n * *\n*****"
    elif "hình chữ x" in t_lower:
        desc = "Vẽ hình chữ X kích thước $N \\times N$ bằng ký tự `*` ($N$ lẻ)."
        in_fmt = "Số nguyên lẻ $N$."
        out_fmt = "Hình chữ X."
        tc_in = "5"
        tc_out = "*   *\n * * \n  *  \n * * \n*   *"

    # 6. Mảng 1 chiều (List/Array)
    elif "nhập và xuất mảng 1 chiều" in t_lower:
        desc = "Viết hàm nhập và xuất mảng 1 chiều các số nguyên gồm $N$ phần tử."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Xuất các phần tử mảng cách nhau bởi khoảng trắng."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "1 2 3 4 5"
    elif "tổng các phần tử trong mảng" in t_lower:
        desc = "Tính tổng các phần tử trong mảng 1 chiều."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên trong mảng."
        out_fmt = "Một số nguyên là tổng các phần tử."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "15"
    elif "giá trị lớn nhất (max)" in t_lower:
        desc = "Tìm giá trị lớn nhất (Max) trong mảng 1 chiều."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Giá trị Max."
        tc_in = "4\n10 4 20 15"
        tc_out = "20"
    elif "giá trị nhỏ nhất (min)" in t_lower:
        desc = "Tìm giá trị nhỏ nhất (Min) trong mảng 1 chiều."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Giá trị Min."
        tc_in = "4\n10 4 20 15"
        tc_out = "4"
    elif "số chẵn và số lẻ trong mảng" in t_lower:
        desc = "Đếm số lượng số chẵn và số lẻ trong mảng 1 chiều."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Số lượng số chẵn và số lẻ cách nhau khoảng trắng."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "2 3"
    elif "số âm, số dương và số 0 trong mảng" in t_lower:
        desc = "Đếm số lượng số âm, số dương và số 0 trong mảng 1 chiều."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "In ra 3 giá trị tương ứng."
        tc_in = "5\n-1 2 0 -3 4"
        tc_out = "2 2 1"
    elif "đảo ngược thứ tự" in t_lower and "mảng" in t_lower:
        desc = "Đảo ngược thứ tự các phần tử trong mảng 1 chiều."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Mảng sau khi đảo ngược."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "5 4 3 2 1"
    elif "sao chép" in t_lower and "mảng" in t_lower:
        desc = "Sao chép các phần tử từ mảng này sang mảng khác rồi in mảng đó ra."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Mảng sao chép."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "1 2 3 4 5"
    elif "chèn một phần tử" in t_lower:
        desc = "Chèn một phần tử có giá trị $Val$ vào vị trí index $K$ trong mảng gồm $N$ phần tử ban đầu."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên. Dòng 3: Giá trị $Val$ và chỉ số $K$ cách nhau khoảng trắng."
        out_fmt = "Mảng sau khi chèn."
        tc_in = "5\n1 2 3 4 5\n99 2"
        tc_out = "1 2 99 3 4 5"
    elif "xóa phần tử" in t_lower and "vị trí k" in t_lower:
        desc = "Xóa phần tử tại vị trí index $K$ trong mảng gồm $N$ phần tử."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên. Dòng 3: Chỉ số $K$ cần xóa."
        out_fmt = "Mảng sau khi xóa."
        tc_in = "5\n1 2 3 4 5\n2"
        tc_out = "1 2 4 5"
    elif "lớn thứ hai trong mảng" in t_lower:
        desc = "Tìm phần tử có giá trị lớn thứ hai trong mảng 1 chiều các số nguyên."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên khác nhau."
        out_fmt = "Giá trị lớn thứ hai."
        tc_in = "5\n10 20 4 5 15"
        tc_out = "15"
    elif "nhỏ thứ hai trong mảng" in t_lower:
        desc = "Tìm phần tử có giá trị nhỏ thứ hai trong mảng 1 chiều các số nguyên."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên khác nhau."
        out_fmt = "Giá trị nhỏ thứ hai."
        tc_in = "5\n10 20 4 5 15"
        tc_out = "5"
    elif "tần suất xuất hiện" in t_lower and "mảng" in t_lower:
        desc = "Đếm tần suất xuất hiện của từng phần tử trong mảng, in ra theo định dạng `giá_trị:tần_suất` tăng dần theo giá trị."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Danh sách tần suất."
        tc_in = "5\n1 2 1 2 3"
        tc_out = "1:2\n2:2\n3:1"
    elif "xuất hiện duy nhất" in t_lower and "mảng" in t_lower:
        desc = "Tìm các phần tử xuất hiện duy nhất một lần trong mảng."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Các phần tử duy nhất cách nhau khoảng trắng."
        tc_in = "5\n1 2 1 2 3"
        tc_out = "3"
    elif "trộn hai mảng" in t_lower:
        desc = "Trộn hai mảng đã sắp xếp tăng dần thành một mảng mới cũng sắp xếp tăng dần."
        in_fmt = "Dòng 1: Số $N_1$. Dòng 2: $N_1$ số mảng 1. Dòng 3: Số $N_2$. Dòng 4: $N_2$ số mảng 2."
        out_fmt = "Mảng kết quả."
        tc_in = "3\n1 3 5\n3\n2 4 6"
        tc_out = "1 2 3 4 5 6"

    # 7. Sắp xếp & Tìm kiếm trên Mảng
    elif "tìm kiếm tuyến tính" in t_lower:
        desc = "Tìm vị trí index xuất hiện đầu tiên của giá trị $X$ trong mảng bằng Tìm kiếm tuyến tính. Nếu không thấy in `-1`."
        in_fmt = "Dòng 1: $N$ và giá trị $X$. Dòng 2: $N$ số nguyên."
        out_fmt = "Chỉ số index tìm thấy."
        tc_in = "5 3\n1 2 3 4 5"
        tc_out = "2"
    elif "tìm kiếm nhị phân" in t_lower:
        desc = "Tìm vị trí index của giá trị $X$ trong mảng đã sắp xếp tăng dần bằng Tìm kiếm nhị phân. Nếu không thấy in `-1`."
        in_fmt = "Dòng 1: $N$ và giá trị $X$. Dòng 2: $N$ số nguyên đã sắp xếp."
        out_fmt = "Chỉ số index tìm thấy."
        tc_in = "5 4\n1 2 3 4 5"
        tc_out = "3"
    elif "sort" in t_lower or "sắp xếp mảng" in t_lower:
        desc = "Sắp xếp mảng số nguyên sử dụng thuật toán sắp xếp."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Mảng sau khi sắp xếp."
        tc_in = "5\n5 3 1 4 2"
        if "giảm" in t_lower:
            tc_out = "5 4 3 2 1"
        else:
            tc_out = "1 2 3 4 5"
    elif "sắp xếp tăng dần hay chưa" in t_lower:
        desc = "Kiểm tra xem mảng số nguyên đã được sắp xếp tăng dần hay chưa."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "YES"
    elif "dịch chuyển tất cả các số 0" in t_lower:
        desc = "Dịch chuyển tất cả các số 0 trong mảng về cuối mảng mà không làm thay đổi thứ tự tương đối của các số khác."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Mảng kết quả."
        tc_in = "5\n1 0 2 0 3"
        tc_out = "1 2 3 0 0"
    elif "tách các phần tử chẵn và lẻ" in t_lower:
        desc = "Tách các phần tử chẵn và lẻ của một mảng thành hai mảng riêng biệt, in mảng chẵn trước mảng lẻ sau."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Dòng 1: Mảng chẵn. Dòng 2: Mảng lẻ."
        tc_in = "5\n1 2 3 4 5"
        tc_out = "2 4\n1 3 5"
    elif "tổng bằng một giá trị x" in t_lower:
        desc = "Tìm hai phần tử trong mảng có tổng bằng $X$ (nhiều đáp án thì in cặp có chỉ số index nhỏ hơn trước)."
        in_fmt = "Dòng 1: $N$ và $X$. Dòng 2: $N$ số nguyên."
        out_fmt = "Hai số tìm thấy cách nhau khoảng trắng."
        tc_in = "5 9\n1 2 3 4 5"
        tc_out = "4 5"
    elif "chiếm đa số" in t_lower:
        desc = "Tìm phần tử xuất hiện nhiều nhất trong mảng với số lần xuất hiện $> N/2$."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Phần tử chiếm đa số."
        tc_in = "5\n2 2 1 2 3"
        tc_out = "2"
    elif "xoay mảng sang trái" in t_lower:
        desc = "Xoay mảng sang trái $K$ vị trí."
        in_fmt = "Dòng 1: $N$ và $K$. Dòng 2: $N$ số nguyên."
        out_fmt = "Mảng sau khi xoay."
        tc_in = "5 2\n1 2 3 4 5"
        tc_out = "3 4 5 1 2"
    elif "xoay mảng sang phải" in t_lower:
        desc = "Xoay mảng sang phải $K$ vị trí."
        in_fmt = "Dòng 1: $N$ và $K$. Dòng 2: $N$ số nguyên."
        out_fmt = "Mảng sau khi xoay."
        tc_in = "5 2\n1 2 3 4 5"
        tc_out = "4 5 1 2 3"
    elif "bị thiếu" in t_lower:
        desc = "Tìm số bị thiếu trong mảng chứa các số liên tiếp từ $1$ đến $N$ (kích thước mảng thực tế $N-1$)."
        in_fmt = "Dòng 1: Số nguyên $N$. Dòng 2: $N-1$ số nguyên."
        out_fmt = "Số bị thiếu."
        tc_in = "5\n1 2 4 5"
        tc_out = "3"
    elif "bị lặp lại nhiều lần" in t_lower:
        desc = "Tìm các số xuất hiện nhiều hơn 1 lần trong mảng."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên."
        out_fmt = "Các số lặp lại cách nhau khoảng trắng."
        tc_in = "5\n1 2 2 3 3"
        tc_out = "2 3"
    elif "xóa tất cả các phần tử trùng lặp" in t_lower:
        desc = "Xóa tất cả các phần tử trùng lặp trong mảng đã được sắp xếp tăng dần."
        in_fmt = "Dòng 1: $N$. Dòng 2: $N$ số nguyên đã sắp xếp."
        out_fmt = "Mảng kết quả."
        tc_in = "5\n1 2 2 3 3"
        tc_out = "1 2 3"

    # 8. Mảng 2 chiều (Ma trận)
    elif "nhập và xuất ma trận" in t_lower:
        desc = "Viết hàm nhập và xuất ma trận kích thước $R \\times C$."
        in_fmt = "Dòng 1: Số hàng $R$ và số cột $C$. Tiếp theo là $R$ dòng, mỗi dòng $C$ số."
        out_fmt = "In ma trận theo đúng cấu trúc hàng cột."
        tc_in = "2 3\n1 2 3\n4 5 6"
        tc_out = "1 2 3\n4 5 6"
    elif "cộng hai ma trận" in t_lower:
        desc = "Cộng hai ma trận có cùng kích thước $R \\times C$."
        in_fmt = "Dòng 1: $R, C$. Các dòng sau chứa các phần tử của hai ma trận."
        out_fmt = "Ma trận tổng."
        tc_in = "2 2\n1 2\n3 4\n2 2\n5 6\n7 8"
        tc_out = "6 8\n10 12"
    elif "trừ hai ma trận" in t_lower:
        desc = "Trừ hai ma trận có cùng kích thước $R \\times C$."
        in_fmt = "Dòng 1: $R, C$. Các dòng sau chứa các phần tử của hai ma trận."
        out_fmt = "Ma trận hiệu."
        tc_in = "2 2\n5 6\n7 8\n2 2\n1 2\n3 4"
        tc_out = "4 4\n4 4"
    elif "nhân hai ma trận" in t_lower:
        desc = "Nhân hai ma trận kích thước thích hợp."
        in_fmt = "Dòng 1: kích thước ma trận 1 ($R_1, C_1$). Các dòng tiếp theo là ma trận 1. Sau đó là kích thước ma trận 2 ($R_2, C_2$) và ma trận 2."
        out_fmt = "Ma trận tích."
        tc_in = "2 2\n1 2\n3 4\n2 2\n2 0\n1 2"
        tc_out = "4 4\n10 8"
    elif "bằng nhau hay không" in t_lower and "ma trận" in t_lower:
        desc = "Kiểm tra hai ma trận có kích thước giống nhau và các phần tử tương ứng hoàn toàn bằng nhau hay không."
        in_fmt = "Kích thước và phần tử 2 ma trận."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "2 2\n1 2\n3 4\n2 2\n1 2\n3 4"
        tc_out = "YES"
    elif "đường chéo chính" in t_lower:
        desc = "Tính tổng các phần tử trên đường chéo chính của ma trận vuông $N \\times N$."
        in_fmt = "Dòng 1: Số nguyên $N$. Các dòng tiếp theo là ma trận."
        out_fmt = "Tổng đường chéo chính."
        tc_in = "3\n1 2 3\n4 5 6\n7 8 9"
        tc_out = "15"
    elif "đường chéo phụ" in t_lower:
        desc = "Tính tổng các phần tử trên đường chéo phụ của ma trận vuông $N \\times N$."
        in_fmt = "Dòng 1: Số nguyên $N$. Các dòng tiếp theo là ma trận."
        out_fmt = "Tổng đường chéo phụ."
        tc_in = "3\n1 2 3\n4 5 6\n7 8 9"
        tc_out = "15"
    elif "lớn nhất và nhỏ nhất" in t_lower and "ma trận" in t_lower:
        desc = "Tìm giá trị lớn nhất (Max) và nhỏ nhất (Min) trong ma trận $R \\times C$."
        in_fmt = "Dòng 1: $R$ và $C$. Các dòng sau là ma trận."
        out_fmt = "In ra Max và Min cách nhau khoảng trắng."
        tc_in = "2 2\n1 9\n4 2"
        tc_out = "9 1"
    elif "hàng và từng cột" in t_lower:
        desc = "Tính tổng các phần tử của từng hàng và từng cột trong ma trận $R \\times C$."
        in_fmt = "Dòng 1: $R, C$. Các dòng sau là ma trận."
        out_fmt = "Dòng 1: Các tổng hàng. Dòng 2: Các tổng cột."
        tc_in = "2 2\n1 2\n3 4"
        tc_out = "3 7\n4 6"
    elif "chuyển vị" in t_lower and "ma trận" in t_lower:
        desc = "Tìm ma trận chuyển vị (Transpose) của một ma trận kích thước $R \\times C$."
        in_fmt = "Dòng 1: $R, C$. Các dòng sau là ma trận."
        out_fmt = "Ma trận chuyển vị."
        tc_in = "2 3\n1 2 3\n4 5 6"
        tc_out = "1 4\n2 5\n3 6"
    elif "đơn vị" in t_lower and "ma trận" in t_lower:
        desc = "Kiểm tra xem ma trận vuông $N \\times N$ có phải ma trận đơn vị (đường chéo chính bằng 1, các vị trí khác bằng 0) không."
        in_fmt = "Dòng 1: $N$. Các dòng sau là ma trận."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "3\n1 0 0\n0 1 0\n0 0 1"
        tc_out = "YES"
    elif "đối xứng" in t_lower and "ma trận" in t_lower:
        desc = "Kiểm tra xem ma trận vuông $N \\times N$ có đối xứng (bằng chuyển vị của chính nó) không."
        in_fmt = "Dòng 1: $N$. Các dòng sau là ma trận."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "3\n1 2 3\n2 4 5\n3 5 6"
        tc_out = "YES"
    elif "ma trận thưa" in t_lower:
        desc = "Kiểm tra xem ma trận có phải ma trận thưa (số lượng phần tử bằng 0 chiếm hơn 50%) không."
        in_fmt = "Dòng 1: $R, C$. Các dòng sau là ma trận."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "3 3\n1 0 0\n0 0 2\n0 0 0"
        tc_out = "YES"
    elif "nửa tam giác trên" in t_lower:
        desc = "In ra phần nửa tam giác trên của ma trận vuông $N \\times N$ (các phần tử phía dưới đường chéo chính chuyển thành 0)."
        in_fmt = "Dòng 1: $N$. Các dòng sau là ma trận."
        out_fmt = "Ma trận kết quả."
        tc_in = "3\n1 2 3\n4 5 6\n7 8 9"
        tc_out = "1 2 3\n0 5 6\n0 0 9"
    elif "nửa tam giác dưới" in t_lower:
        desc = "In ra phần nửa tam giác dưới của ma trận vuông $N \\times N$ (các phần tử phía trên đường chéo chính chuyển thành 0)."
        in_fmt = "Dòng 1: $N$. Các dòng sau là ma trận."
        out_fmt = "Ma trận kết quả."
        tc_in = "3\n1 2 3\n4 5 6\n7 8 9"
        tc_out = "1 0 0\n4 5 0\n7 8 9"

    # 9. Xử lý Chuỗi ký tự (Strings)
    elif "độ dài của một chuỗi" in t_lower:
        desc = "Viết hàm tính độ dài của một chuỗi ký tự $S$."
        in_fmt = "Một chuỗi ký tự."
        out_fmt = "Số nguyên độ dài chuỗi."
        tc_in = "itaceda"
        tc_out = "7"
    elif "sao chép" in t_lower and "chuỗi" in t_lower:
        desc = "Sao chép một chuỗi ký tự sang một chuỗi khác rồi in ra."
        in_fmt = "Một chuỗi ký tự."
        out_fmt = "Chuỗi kết quả."
        tc_in = "itaceda"
        tc_out = "itaceda"
    elif "nối hai chuỗi" in t_lower:
        desc = "Nối hai chuỗi ký tự lại với nhau."
        in_fmt = "Hai chuỗi ký tự cách nhau khoảng trắng."
        out_fmt = "Chuỗi kết quả nối."
        tc_in = "ita ceda"
        tc_out = "itaceda"
    elif "so sánh sự giống nhau" in t_lower and "chuỗi" in t_lower:
        desc = "So sánh xem hai chuỗi ký tự có giống hệt nhau hay không."
        in_fmt = "Hai chuỗi ký tự cách nhau khoảng trắng."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "abc abc"
        tc_out = "YES"
    elif "chữ thường thành chữ in hoa" in t_lower:
        desc = "Chuyển đổi toàn bộ các ký tự chữ thường thành chữ in hoa."
        in_fmt = "Chuỗi chữ thường."
        out_fmt = "Chuỗi in hoa."
        tc_in = "itaceda"
        tc_out = "ITACEDA"
    elif "chữ in hoa thành chữ thường" in t_lower:
        desc = "Chuyển đổi toàn bộ các ký tự chữ in hoa thành chữ thường."
        in_fmt = "Chuỗi in hoa."
        out_fmt = "Chuỗi chữ thường."
        tc_in = "ITACEDA"
        tc_out = "itaceda"
    elif "nguyên âm, phụ âm và số trong một chuỗi" in t_lower:
        desc = "Đếm số lượng nguyên âm, phụ âm và chữ số có trong một chuỗi ký tự."
        in_fmt = "Một chuỗi ký tự viết liền."
        out_fmt = "Số lượng nguyên âm, phụ âm và chữ số cách nhau khoảng trắng."
        tc_in = "itaceda123"
        tc_out = "4 3 3"
    elif "từ có trong một chuỗi" in t_lower:
        desc = "Đếm số lượng từ (cách nhau bởi khoảng trắng) có trong một chuỗi văn bản."
        in_fmt = "Một chuỗi văn bản."
        out_fmt = "Số lượng từ."
        tc_in = "hoc lap trinh tai itaceda"
        tc_out = "5"
    elif "xuất hiện đầu tiên" in t_lower and "chuỗi" in t_lower:
        desc = "Tìm vị trí index xuất hiện đầu tiên của ký tự $C$ trong chuỗi $S$. Nếu không thấy in `-1`."
        in_fmt = "Dòng 1: Chuỗi $S$. Dòng 2: Ký tự $C$."
        out_fmt = "Chỉ số index."
        tc_in = "itaceda\na"
        tc_out = "2"
    elif "xuất hiện cuối cùng" in t_lower and "chuỗi" in t_lower:
        desc = "Tìm vị trí index xuất hiện cuối cùng của ký tự $C$ trong chuỗi $S$. Nếu không thấy in `-1`."
        in_fmt = "Dòng 1: Chuỗi $S$. Dòng 2: Ký tự $C$."
        out_fmt = "Chỉ số index."
        tc_in = "itaceda\na"
        tc_out = "6"
    elif "xóa mọi lần xuất hiện" in t_lower and "chuỗi" in t_lower:
        desc = "Xóa mọi lần xuất hiện của ký tự $C$ cụ thể khỏi chuỗi $S$."
        in_fmt = "Dòng 1: Chuỗi $S$. Dòng 2: Ký tự $C$."
        out_fmt = "Chuỗi kết quả."
        tc_in = "itaceda\na"
        tc_out = "itced"
    elif "thay thế một ký tự" in t_lower:
        desc = "Thay thế tất cả các lần xuất hiện của ký tự $C_1$ bằng ký tự $C_2$ trong chuỗi $S$."
        in_fmt = "Dòng 1: Chuỗi $S$. Dòng 2: Ký tự $C_1$ và $C_2$ cách nhau khoảng trắng."
        out_fmt = "Chuỗi kết quả."
        tc_in = "itaceda\na o"
        tc_out = "itocedo"
    elif "trim" in t_lower:
        desc = "Xóa toàn bộ các khoảng trắng thừa ở đầu và cuối chuỗi $S$."
        in_fmt = "Chuỗi $S$ có chứa khoảng trắng thừa."
        out_fmt = "Chuỗi kết quả sau khi Trim."
        tc_in = "   itaceda   "
        tc_out = "itaceda"
    elif "đảo ngược" in t_lower and "chuỗi" in t_lower:
        desc = "Nhập vào một chuỗi ký tự $S$. Hãy in ra chuỗi đảo ngược của $S$."
        in_fmt = "Một chuỗi ký tự $S$."
        out_fmt = "Chuỗi ký tự sau khi đã đảo ngược."
        tc_in = "itaceda"
        tc_out = "adecati"
    elif "đối xứng" in t_lower and "chuỗi" in t_lower:
        desc = "Kiểm tra xem chuỗi ký tự $S$ có phải là chuỗi đối xứng (Palindrome - đọc xuôi hay ngược đều giống nhau) hay không."
        in_fmt = "Một chuỗi ký tự $S$."
        out_fmt = "In ra `YES` nếu là chuỗi đối xứng, ngược lại in `NO`."
        tc_in = "radar"
        tc_out = "YES"

    # 10. Thuật toán tổng hợp & Bài toán Game cơ bản
    elif "độ dài lớn nhất" in t_lower and "từ" in t_lower:
        desc = "Tìm từ có độ dài lớn nhất trong chuỗi văn bản (nếu trùng độ dài, lấy từ xuất hiện trước)."
        in_fmt = "Chuỗi văn bản."
        out_fmt = "Từ dài nhất."
        tc_in = "hoc lap trinh tai itaceda"
        tc_out = "itaceda"
    elif "title case" in t_lower:
        desc = "Chuyển đổi chuỗi sang định dạng Title Case (viết hoa chữ cái đầu tiên của mỗi từ, các chữ cái khác viết thường)."
        in_fmt = "Chuỗi văn bản."
        out_fmt = "Chuỗi Title Case."
        tc_in = "hoc lap trinh"
        tc_out = "Hoc Lap Trinh"
    elif "anagram" in t_lower:
        desc = "Kiểm tra xem hai chuỗi $S_1$ và $S_2$ có phải là đảo chữ (Anagram) của nhau không."
        in_fmt = "Hai chuỗi cách nhau khoảng trắng."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "silent listen"
        tc_out = "YES"
    elif "pangram" in t_lower:
        desc = "Kiểm tra chuỗi $S$ có chứa đầy đủ các chữ cái từ a-z (không phân biệt hoa thường) hay không."
        in_fmt = "Một chuỗi văn bản."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "the quick brown fox jumps over the lazy dog"
        tc_out = "YES"
    elif "trích xuất tất cả các chữ số" in t_lower:
        desc = "Trích xuất và in ra tất cả các chữ số xuất hiện trong một chuỗi ký tự theo thứ tự xuất hiện."
        in_fmt = "Một chuỗi ký tự."
        out_fmt = "Chuỗi các chữ số."
        tc_in = "itaceda12345"
        tc_out = "12345"
    elif "trùng lặp, chỉ giữ lại các ký tự duy nhất trong chuỗi" in t_lower:
        desc = "Xóa các ký tự trùng lặp trong chuỗi, chỉ giữ lại sự xuất hiện đầu tiên của từng ký tự."
        in_fmt = "Một chuỗi ký tự."
        out_fmt = "Chuỗi kết quả."
        tc_in = "itaceda"
        tc_out = "itaced"
    elif "tần suất xuất hiện" in t_lower and "chuỗi" in t_lower:
        desc = "Đếm tần suất xuất hiện của từng ký tự trong chuỗi, in theo định dạng `ký_tự:tần_suất`."
        in_fmt = "Chuỗi ký tự."
        out_fmt = "Kết quả đếm."
        tc_in = "itaceda"
        tc_out = "i:1\nt:1\na:2\nc:1\ne:1\nd:1"
    elif "nhị phân sang số thập phân" in t_lower:
        desc = "Chuyển đổi một chuỗi nhị phân $B$ sang số thập phân tương ứng."
        in_fmt = "Chuỗi nhị phân $B$."
        out_fmt = "Số thập phân."
        tc_in = "1010"
        tc_out = "10"
    elif "thập phân nguyên sang chuỗi nhị phân" in t_lower:
        desc = "Chuyển đổi một số thập phân nguyên dương $N$ sang chuỗi nhị phân tương ứng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Chuỗi nhị phân."
        tc_in = "10"
        tc_out = "1010"
    elif "email" in t_lower:
        desc = "Kiểm tra xem chuỗi nhập vào có định dạng email hợp lệ cơ bản không (chứa ký tự `@` và sau đó có dấu `.`)."
        in_fmt = "Một chuỗi email."
        out_fmt = "In `YES` hoặc `NO`."
        tc_in = "test@itaceda.vn"
        tc_out = "YES"
    elif "la mã thành số nguyên" in t_lower:
        desc = "Chuyển đổi số La Mã thành số thập phân nguyên tương ứng."
        in_fmt = "Chuỗi chữ số La Mã."
        out_fmt = "Số nguyên tương ứng."
        tc_in = "XIV"
        tc_out = "14"
    elif "số nguyên thành chữ số la mã" in t_lower:
        desc = "Chuyển đổi số nguyên dương $N$ thành chuỗi số La Mã tương ứng."
        in_fmt = "Số nguyên dương $N$."
        out_fmt = "Chuỗi số La Mã."
        tc_in = "14"
        tc_out = "XIV"
    elif "oẳn tù tì" in t_lower:
        desc = "Nhập vào lựa chọn của người chơi: `KEO`, `BUA`, hoặc `BAO`. Hệ thống giả định máy chọn `BUA`. In ra kết quả của người chơi: `THANG`, `THUA`, hoặc `HOA`."
        in_fmt = "Chuỗi `KEO`, `BUA`, hoặc `BAO`."
        out_fmt = "In ra `THANG`, `THUA`, hoặc `HOA`."
        tc_in = "BAO"
        tc_out = "THANG"
    elif "đoán số ngẫu nhiên" in t_lower:
        desc = "Trò chơi đoán số: Máy chọn số bí mật là 7. Người chơi nhập số đoán $X$. In ra: `CHINH XAC` nếu $X=7$, `THAP HON` nếu $X < 7$, `CAO HON` nếu $X > 7`."
        in_fmt = "Số đoán $X$."
        out_fmt = "In ra `CHINH XAC`, `THAP HON`, hoặc `CAO HON`."
        tc_in = "5"
        tc_out = "THAP HON"
    elif "tic-tac-toe" in t_lower:
        desc = "Lập trình kiểm tra nước đi trong Tic-Tac-Toe: bàn cờ 3x3 chứa các ký tự `.`, `X`, `O`. Người chơi muốn điền vào vị trí index hàng $r$ cột $c$. Nếu vị trí đó trống (chứa `.`), in ra `HOP LE`, ngược lại in `KHONG HOP LE`."
        in_fmt = "Đầu vào là bàn cờ 3x3 dòng, sau đó là hai số $r, c$ nước đi."
        out_fmt = "In ra `HOP LE` hoặc `KHONG HOP LE`."
        tc_in = "...\n...\n...\n1 1"
        tc_out = "HOP LE"

    return desc, in_fmt, out_fmt, tc_in, tc_out


def update_db():
    app = create_app()
    with app.app_context():
        problems = Problem.query.all()
        count = 0
        
        for p in problems:
            # Skip the first initial problem "Giải phương trình"
            if "Giải phương trình" in p.title and "3 số nguyên" in p.input_format:
                continue
                
            desc, in_fmt, out_fmt, tc_in, tc_out = smart_generate(p.title)
            
            p.description = desc
            p.input_format = in_fmt
            p.output_format = out_fmt
            
            # Find the sample test case and update it
            tc = TestCase.query.filter_by(problem_id=p.id, is_sample=True).first()
            if tc:
                tc.input_data = tc_in
                tc.expected_output = tc_out
            else:
                new_tc = TestCase(
                    problem_id=p.id,
                    input_data=tc_in,
                    expected_output=tc_out,
                    is_sample=True
                )
                db.session.add(new_tc)
                
            count += 1
            
        db.session.commit()
        print(f"Updated {count} problems successfully.")

if __name__ == '__main__':
    update_db()
