import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/home.css'; // For Navbar styles
import '../styles/home-modern.css'; // For the new modern layout

const Home = () => {
    return (
        <div className="home-modern-container">
            <Navbar />
            
            <div className="bg-glow-1"></div>
            <div className="bg-glow-2"></div>

            <main>
                {/* Stunning Modern Hero Section */}
                <section className="hero-modern">
                    <div className="hero-pill">
                        🚀 <span className="highlight">Mới!</span> ITACEDA Phiên bản 2.0 đã chính thức ra mắt
                    </div>
                    
                    <h1 className="hero-title-modern">
                        Nâng Tầm Kỹ Năng Lập Trình <br />
                        Với <span className="text-gradient-modern">Hệ Sinh Thái Toàn Diện</span>
                    </h1>
                    
                    <p className="hero-desc-modern">
                        Nền tảng tối thượng dành riêng cho học viên IT ACEDA. Luyện tập thuật toán, 
                        thách đấu qua các kỳ thi, và theo dõi hành trình thăng hạng của bạn theo thời gian thực.
                    </p>
                    
                    <div className="hero-actions-modern">
                        <Link to="/problems" className="btn-primary-modern">
                            ⚡ Bắt đầu luyện tập
                        </Link>
                        <Link to="/contests" className="btn-secondary-modern">
                            🏆 Khám phá kỳ thi
                        </Link>
                    </div>

                    {/* Modern IDE Mock Window */}
                    <div className="ide-mock">
                        <div className="ide-header">
                            <div className="ide-dots">
                                <div className="mac-btn close"></div>
                                <div className="mac-btn min"></div>
                                <div className="mac-btn max"></div>
                            </div>
                            <div className="ide-tab">
                                <span style={{ color: '#60a5fa' }}>📄</span> welcome.cpp
                            </div>
                        </div>
                        <div className="ide-body">
                            <pre>
                                <code>
<span className="c-kw">#include</span> <span className="c-str">&lt;iostream&gt;</span>
<br/><br/>
<span className="c-type">int</span> <span className="c-func">main</span>() {'{'}
<br/>
{'    '}<span className="c-comment">// Khởi đầu hành trình chinh phục đỉnh cao</span>
<br/>
{'    '}<span className="c-punc">std::</span>cout &lt;&lt; <span className="c-str">"Hello IT ACEDA Coder! 🚀"</span> &lt;&lt; <span className="c-punc">std::</span>endl;
<br/>
{'    '}<span className="c-kw">return</span> <span className="c-num">0</span>;
<br/>
{'}'}
                                </code>
                            </pre>
                        </div>
                        <div className="ide-footer">
                            <div>⏱ Thời gian: <span style={{ color: '#e2e8f0' }}>0.012s</span> | 💾 Bộ nhớ: <span style={{ color: '#e2e8f0' }}>1024KB</span></div>
                            <div className="ide-status">✓ CHÍNH XÁC (AC)</div>
                        </div>
                    </div>
                </section>

                {/* Modern Features Grid */}
                <section className="features-grid">
                    <div className="feature-box">
                        <div className="feature-icon">🧩</div>
                        <h3>Kho bài tập đa dạng</h3>
                        <p>Hệ thống tự động chấm điểm với hàng trăm bài tập phân cấp từ cơ bản đến cấu trúc dữ liệu nâng cao.</p>
                    </div>
                    <div className="feature-box">
                        <div className="feature-icon">⚡</div>
                        <h3>Hiệu năng siêu tốc</h3>
                        <p>Máy chấm (Judge) tối ưu hóa, hỗ trợ đa ngôn ngữ với thời gian phản hồi chưa tới 1 giây.</p>
                    </div>
                    <div className="feature-box">
                        <div className="feature-icon">📈</div>
                        <h3>Theo dõi tiến độ</h3>
                        <p>Bảng xếp hạng thời gian thực và biểu đồ phân tích chi tiết kỹ năng qua từng ngày luyện tập.</p>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
