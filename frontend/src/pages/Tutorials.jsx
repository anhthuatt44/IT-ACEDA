import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const steps = [
    {
        id: 1,
        icon: '1️⃣',
        title: 'Tạo tài khoản & Đăng nhập',
        description: (
            <>
                Đầu tiên, bạn hãy đăng ký một tài khoản học viên tại trang <strong style={{ color: '#374151' }}>Đăng ký</strong>. Sau khi hoàn tất, hãy tiến hành đăng nhập để lưu trữ tiến độ, nộp bài, và tham gia xếp hạng.
            </>
        ),
        iconBg: 'rgba(59, 130, 246, 0.1)',
        iconColor: '#2563EB',
    },
    {
        id: 2,
        icon: '2️⃣',
        title: 'Luyện tập bài tập thuật toán',
        description: (
            <>
                Truy cập mục <strong style={{ color: '#374151' }}>Bài tập</strong> để xem danh sách bài tập. Tại đây, bạn có thể lọc bài theo chủ đề (Toán học, Quy hoạch động, Đồ thị...). Click chọn một bài tập để bắt đầu viết code giải quyết vấn đề.
            </>
        ),
        iconBg: 'rgba(34, 197, 94, 0.1)',
        iconColor: '#16A34A',
    },
    {
        id: 3,
        icon: '3️⃣',
        title: 'Làm bài & Chạy thử nghiệm',
        description: (
            <>
                Trình biên dịch tích hợp cho phép bạn chọn ngôn ngữ lập trình (C++, Python...) và gõ code trực tiếp. Sử dụng nút <strong style={{ color: '#374151' }}>Chạy thử</strong> với các testcase mẫu để kiểm tra tính đúng đắn trước khi nộp bài.
            </>
        ),
        iconBg: 'rgba(245, 158, 11, 0.1)',
        iconColor: '#D97706',
    },
    {
        id: 4,
        icon: '4️⃣',
        title: 'Hiểu rõ kết quả chấm bài',
        description: (
            <>
                Khi nộp bài, hệ thống sẽ chạy qua toàn bộ bộ test ngầm. Kết quả hiển thị các trạng thái như:{' '}
                <span style={{ color: '#22C55E', fontWeight: 700 }}>AC (Chính xác)</span>,{' '}
                <span style={{ color: '#EF4444', fontWeight: 700 }}>WA (Sai đáp án)</span>,{' '}
                <span style={{ color: '#F59E0B', fontWeight: 700 }}>TLE (Quá thời gian)</span>, hoặc{' '}
                <span style={{ color: '#6B7280', fontWeight: 700 }}>CE (Lỗi biên dịch)</span>.
            </>
        ),
        iconBg: 'rgba(239, 68, 68, 0.1)',
        iconColor: '#DC2626',
    },
    {
        id: 5,
        icon: '5️⃣',
        title: 'Đăng ký & Tham gia Cuộc thi',
        description: (
            <>
                Admin thường xuyên tạo ra các kỳ thi thuật toán. Học viên cần truy cập mục <strong style={{ color: '#374151' }}>Cuộc thi</strong> để xem danh sách và ấn <strong style={{ color: '#374151' }}>Đăng ký tham gia</strong> (bắt buộc phải đăng nhập trước). Khi cuộc thi bắt đầu, bạn sẽ được tham gia giải bài tính điểm trực tiếp.
            </>
        ),
        iconBg: 'rgba(139, 92, 246, 0.1)',
        iconColor: '#7C3AED',
    },
    {
        id: 6,
        icon: '6️⃣',
        title: 'Thăng hạng trên Bảng xếp hạng',
        description: (
            <>
                Mỗi bài tập giải đúng ở trạng thái AC sẽ cộng điểm cho bạn. Bạn có thể theo dõi vị thế của mình tại trang <strong style={{ color: '#374151' }}>Xếp hạng</strong>. Hãy tích lũy điểm số và leo lên top vinh danh nhé!
            </>
        ),
        iconBg: 'rgba(236, 72, 153, 0.1)',
        iconColor: '#DB2777',
    },
];

const faqs = [
    {
        id: 1,
        question: 'Tại sao tôi nộp bài nhưng bị lỗi dịch (CE)?',
        answer: 'Hãy chắc chắn bạn chọn đúng ngôn ngữ biên dịch tương ứng với ngôn ngữ viết code của bạn (ví dụ viết code C++ nhưng lại chọn trình biên dịch Python).',
    },
    {
        id: 2,
        question: 'Làm thế nào để tạo cuộc thi mới?',
        answer: 'Chức năng tạo cuộc thi chỉ dành riêng cho tài khoản Quản trị viên (Admin). Admin có thể truy cập khu vực Admin để thiết lập và công bố các cuộc thi.',
    },
];

const StepCard = ({ step }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1.5px solid #F3F4F6',
                padding: '28px',
                boxShadow: isHovered
                    ? '0 12px 24px -6px rgba(0, 0, 0, 0.08), 0 4px 8px -4px rgba(0, 0, 0, 0.04)'
                    : '0 2px 8px rgba(0, 0, 0, 0.05)',
                transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div
                style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    marginBottom: '18px',
                    backgroundColor: step.iconBg,
                    color: step.iconColor,
                }}
            >
                {step.icon}
            </div>
            <h3
                style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#111827',
                    margin: '0 0 10px 0',
                    letterSpacing: '-0.01em',
                }}
            >
                {step.title}
            </h3>
            <p
                style={{
                    fontSize: '14px',
                    color: '#6B7280',
                    lineHeight: 1.7,
                    margin: 0,
                }}
            >
                {step.description}
            </p>
        </div>
    );
};

const Tutorials = () => {
    return (
        <div
            style={{
                minHeight: '100vh',
                backgroundColor: '#F8FAFC',
                fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Navbar />

            <main
                style={{
                    flex: 1,
                    maxWidth: '1200px',
                    width: '100%',
                    margin: '0 auto',
                    padding: '60px 20px',
                    boxSizing: 'border-box',
                }}
            >
                {/* Header Section */}
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            backgroundColor: 'rgba(255, 107, 0, 0.12)',
                            border: '1px solid rgba(255, 107, 0, 0.25)',
                            borderRadius: '99px',
                            color: '#FF6B00',
                            fontSize: '12px',
                            fontWeight: 700,
                            padding: '6px 16px',
                            marginBottom: '16px',
                            letterSpacing: '0.02em',
                        }}
                    >
                        📖 Tài liệu học tập & Hướng dẫn
                    </div>

                    <h1
                        style={{
                            fontSize: '36px',
                            fontWeight: 900,
                            color: '#111827',
                            margin: '0 0 16px 0',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Hướng Dẫn Sử Dụng <span style={{ color: '#FF6B00' }}>ITACEDA</span>
                    </h1>

                    <p
                        style={{
                            fontSize: '15px',
                            color: '#6B7280',
                            maxWidth: '650px',
                            margin: '0 auto',
                            lineHeight: 1.6,
                        }}
                    >
                        Chào mừng bạn đến với ITACEDA! Dưới đây là cẩm nang chi tiết giúp bạn nhanh chóng làm quen với nền tảng và bắt đầu hành trình lập trình của mình.
                    </p>
                </div>

                {/* Step Cards Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '24px',
                        marginBottom: '48px',
                    }}
                >
                    {steps.map((step) => (
                        <StepCard key={step.id} step={step} />
                    ))}
                </div>

                {/* FAQ Section */}
                <div
                    style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        padding: '32px',
                        border: '1.5px solid #F3F4F6',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                    }}
                >
                    <h3
                        style={{
                            fontSize: '22px',
                            fontWeight: 800,
                            color: '#111827',
                            margin: '0 0 24px 0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                        }}
                    >
                        <span>💡</span> Câu hỏi thường gặp (FAQ)
                    </h3>

                    <div>
                        {faqs.map((faq, index) => (
                            <div key={faq.id}>
                                {index > 0 && (
                                    <div
                                        style={{
                                            borderTop: '1px solid #F3F4F6',
                                            margin: '20px 0',
                                        }}
                                    />
                                )}
                                <div>
                                    <h4
                                        style={{
                                            fontSize: '15px',
                                            fontWeight: 700,
                                            color: '#111827',
                                            margin: '0 0 8px 0',
                                        }}
                                    >
                                        {faq.question}
                                    </h4>
                                    <p
                                        style={{
                                            fontSize: '14px',
                                            color: '#6B7280',
                                            lineHeight: 1.6,
                                            margin: 0,
                                        }}
                                    >
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Tutorials;
