import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/home-modern.css';

const Tutorials = () => {
    return (
        <div className="home-modern-container">
            <Navbar />
            
            <div className="bg-glow-1"></div>
            <div className="bg-glow-2"></div>

            <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px', position: 'relative', zIndex: 1 }}>
                
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div className="hero-pill" style={{ margin: '0 auto 20px' }}>
                        📖 Tài liệu học tập & Hướng dẫn
                    </div>
                    <h1 className="hero-title-modern" style={{ fontSize: '3rem', margin: '0 auto 16px' }}>
                        Hướng Dẫn <span className="text-gradient-modern">Sử Dụng ITACEDA</span>
                    </h1>
                    <p className="hero-desc-modern" style={{ margin: '0 auto', maxWidth: '650px' }}>
                        Chào mừng bạn đến với ITACEDA! Dưới đây là cẩm nang chi tiết giúp bạn nhanh chóng làm quen với nền tảng và bắt đầu hành trình lập trình của mình.
                    </p>
                </div>

                {/* Step Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '80px' }}>
                    
                    {/* Step 1 */}
                    <div className="feature-box" style={{ padding: '30px' }}>
                        <div className="feature-icon" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>1️⃣</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '16px 0 10px', color: '#0f172a' }}>
                            Tạo tài khoản & Đăng nhập
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>
                            Đầu tiên, bạn hãy đăng ký một tài khoản học viên tại trang <strong>Đăng ký</strong>. Sau khi hoàn tất, hãy tiến hành đăng nhập để lưu trữ tiến độ, nộp bài, và tham gia xếp hạng.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="feature-box" style={{ padding: '30px' }}>
                        <div className="feature-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>2️⃣</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '16px 0 10px', color: '#0f172a' }}>
                            Luyện tập bài tập thuật toán
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>
                            Truy cập mục <strong>Bài tập</strong> để xem danh sách bài tập. Tại đây, bạn có thể lọc bài theo chủ đề (Toán học, Quy hoạch động, Đồ thị...). Click chọn một bài tập để bắt đầu viết code giải quyết vấn đề.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="feature-box" style={{ padding: '30px' }}>
                        <div className="feature-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>3️⃣</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '16px 0 10px', color: '#0f172a' }}>
                            Làm bài & Chạy thử nghiệm
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>
                            Trình biên dịch tích hợp cho phép bạn chọn ngôn ngữ lập trình (C++, Python...) và gõ code trực tiếp. Sử dụng nút <strong>Chạy thử</strong> với các testcase mẫu để kiểm tra tính đúng đắn trước khi nộp bài.
                        </p>
                    </div>

                    {/* Step 4 */}
                    <div className="feature-box" style={{ padding: '30px' }}>
                        <div className="feature-icon" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>4️⃣</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '16px 0 10px', color: '#0f172a' }}>
                            Hiểu rõ kết quả chấm bài
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>
                            Khi nộp bài, hệ thống sẽ chạy qua toàn bộ bộ test ngầm. Kết quả hiển thị các trạng thái như: 
                            <span style={{color: '#10b981', fontWeight: 'bold'}}> AC (Chính xác)</span>, 
                            <span style={{color: '#ef4444', fontWeight: 'bold'}}> WA (Sai đáp án)</span>, 
                            <span style={{color: '#f59e0b', fontWeight: 'bold'}}> TLE (Quá thời gian)</span>, hoặc 
                            <span style={{color: '#94a3b8', fontWeight: 'bold'}}> CE (Lỗi biên dịch)</span>.
                        </p>
                    </div>

                    {/* Step 5 */}
                    <div className="feature-box" style={{ padding: '30px' }}>
                        <div className="feature-icon" style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' }}>5️⃣</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '16px 0 10px', color: '#0f172a' }}>
                            Đăng ký & Tham gia Cuộc thi
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>
                            Admin thường xuyên tạo ra các kỳ thi thuật toán. Học viên cần truy cập mục <strong>Cuộc thi</strong> để xem danh sách và ấn <strong>Đăng ký tham gia</strong> (bắt buộc phải đăng nhập trước). Khi cuộc thi bắt đầu, bạn sẽ được tham gia giải bài tính điểm trực tiếp.
                        </p>
                    </div>

                    {/* Step 6 */}
                    <div className="feature-box" style={{ padding: '30px' }}>
                        <div className="feature-icon" style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899' }}>6️⃣</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '16px 0 10px', color: '#0f172a' }}>
                            Thăng hạng trên Bảng xếp hạng
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>
                            Mỗi bài tập giải đúng ở trạng thái AC sẽ cộng điểm cho bạn. Bạn có thể theo dõi vị thế của mình tại trang <strong>Xếp hạng</strong>. Hãy tích lũy điểm số và leo lên top vinh danh nhé!
                        </p>
                    </div>

                </div>

                {/* FAQ Section */}
                <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '40px', border: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span>💡</span> Một số câu hỏi thường gặp (FAQ)
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <h4 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>Tại sao tôi nộp bài nhưng bị lỗi dịch (CE)?</h4>
                            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.5 }}>Hãy chắc chắn bạn chọn đúng ngôn ngữ biên dịch tương ứng với ngôn ngữ viết code của bạn (ví dụ viết code C++ nhưng lại chọn trình biên dịch Python).</p>
                        </div>
                        <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9' }} />
                        <div>
                            <h4 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>Làm thế nào để tạo cuộc thi mới?</h4>
                            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.5 }}>Chức năng tạo cuộc thi chỉ dành riêng cho tài khoản Quản trị viên (Admin). Admin có thể truy cập khu vực Admin để thiết lập và công bố các cuộc thi.</p>
                        </div>
                    </div>
                </div>

            </main>
            
            <Footer />
        </div>
    );
};

export default Tutorials;
