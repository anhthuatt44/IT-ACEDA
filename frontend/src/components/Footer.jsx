import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-content">
                <div className="footer-brand-section">
                    <h2 className="footer-logo">
                        IT<span className="text-gradient-modern">ACEDA</span>
                    </h2>
                    <p className="footer-description">
                        Nền tảng luyện tập lập trình thuật toán toàn diện dành riêng cho học viên IT ACEDA. Học tập, thách đấu và nâng tầm tư duy mỗi ngày.
                    </p>
                    <div className="footer-socials">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                            🌐
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                            💻
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
                            📺
                        </a>
                    </div>
                </div>

                <div className="footer-links-grid">
                    <div className="footer-links-col">
                        <h3>Hệ thống</h3>
                        <ul>
                            <li><Link to="/">Trang chủ</Link></li>
                            <li><Link to="/problems">Luyện tập</Link></li>
                            <li><Link to="/rank">Xếp hạng</Link></li>
                        </ul>
                    </div>
                    <div className="footer-links-col">
                        <h3>Khóa học</h3>
                        <ul>
                            <li><Link to="/course">C++ Cơ bản</Link></li>
                            <li><Link to="/course">Cấu trúc dữ liệu</Link></li>
                            <li><Link to="/course">Giải thuật nâng cao</Link></li>
                        </ul>
                    </div>
                    <div className="footer-links-col">
                        <h3>Hỗ trợ</h3>
                        <ul>
                            <li><Link to="/tutorials">Hướng dẫn sử dụng</Link></li>
                            <li><Link to="/contests">Kỳ thi thi thử</Link></li>
                            <li><Link to="/groups">Cộng đồng học viên</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 ITACEDA. Tất cả quyền được bảo lưu. Được thiết kế với ❤️ dành cho lập trình viên.</p>
            </div>
        </footer>
    );
};

export default Footer;
