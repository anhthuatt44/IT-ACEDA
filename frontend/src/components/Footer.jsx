import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer
            style={{
                backgroundColor: '#0F172A',
                color: '#94A3B8',
                padding: '60px 24px 20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                marginTop: 'auto',
                width: '100%',
                boxSizing: 'border-box',
            }}
        >
            <style>{`
                .footer-social-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 38px;
                    height: 38px;
                    background-color: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 10px;
                    color: #FFFFFF;
                    text-decoration: none;
                    font-size: 16px;
                    transition: all 0.2s ease;
                }
                .footer-social-btn:hover {
                    background-color: rgba(59, 130, 246, 0.15);
                    border-color: rgba(59, 130, 246, 0.4);
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
                }
                .footer-nav-link {
                    color: #94A3B8;
                    text-decoration: none;
                    font-size: 14px;
                    line-height: 1.5;
                    transition: all 0.2s ease;
                    display: inline-block;
                }
                .footer-nav-link:hover {
                    color: #3B82F6;
                    transform: translateX(3px);
                }
                @media (max-width: 768px) {
                    .footer-main-layout {
                        flex-direction: column !important;
                        gap: 36px !important;
                    }
                    .footer-links-grid {
                        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)) !important;
                        gap: 28px 16px !important;
                        width: 100% !important;
                    }
                    .footer-brand-container {
                        max-width: 100% !important;
                    }
                }
            `}</style>

            {/* Centered Main Layout */}
            <div
                className="footer-main-layout"
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '48px',
                    flexWrap: 'wrap',
                }}
            >
                {/* Brand Section */}
                <div
                    className="footer-brand-container"
                    style={{
                        flex: '1 1 320px',
                        maxWidth: '380px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <h2
                            style={{
                                fontSize: '24px',
                                fontWeight: 800,
                                margin: 0,
                                color: '#FFFFFF',
                                letterSpacing: '-0.5px',
                            }}
                        >
                            IT
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    display: 'inline-block',
                                }}
                            >
                                ACEDA
                            </span>
                        </h2>
                    </div>

                    <p
                        style={{
                            margin: 0,
                            fontSize: '14px',
                            lineHeight: 1.6,
                            color: '#94A3B8',
                        }}
                    >
                        Nền tảng luyện tập lập trình thuật toán toàn diện dành riêng cho học viên IT ACEDA. Học tập, thách đấu và nâng tầm tư duy mỗi ngày.
                    </p>

                    {/* Social Icons */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-social-btn"
                            aria-label="Facebook"
                        >
                            🌐
                        </a>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-social-btn"
                            aria-label="GitHub"
                        >
                            💻
                        </a>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-social-btn"
                            aria-label="YouTube"
                        >
                            📺
                        </a>
                    </div>
                </div>

                {/* Links Grid */}
                <div
                    className="footer-links-grid"
                    style={{
                        flex: '2 1 500px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '32px',
                    }}
                >
                    {/* Column 1: Hệ thống */}
                    <div>
                        <h3
                            style={{
                                color: '#FFFFFF',
                                fontSize: '15px',
                                fontWeight: 700,
                                margin: '0 0 16px 0',
                                letterSpacing: '0.01em',
                            }}
                        >
                            Hệ thống
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li>
                                <Link to="/" className="footer-nav-link">
                                    Trang chủ
                                </Link>
                            </li>
                            <li>
                                <Link to="/problems" className="footer-nav-link">
                                    Luyện tập
                                </Link>
                            </li>
                            <li>
                                <Link to="/rank" className="footer-nav-link">
                                    Xếp hạng
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 2: Khóa học */}
                    <div>
                        <h3
                            style={{
                                color: '#FFFFFF',
                                fontSize: '15px',
                                fontWeight: 700,
                                margin: '0 0 16px 0',
                                letterSpacing: '0.01em',
                            }}
                        >
                            Khóa học
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li>
                                <Link to="/course" className="footer-nav-link">
                                    C++ Cơ bản
                                </Link>
                            </li>
                            <li>
                                <Link to="/course" className="footer-nav-link">
                                    Cấu trúc dữ liệu
                                </Link>
                            </li>
                            <li>
                                <Link to="/course" className="footer-nav-link">
                                    Giải thuật nâng cao
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Hỗ trợ */}
                    <div>
                        <h3
                            style={{
                                color: '#FFFFFF',
                                fontSize: '15px',
                                fontWeight: 700,
                                margin: '0 0 16px 0',
                                letterSpacing: '0.01em',
                            }}
                        >
                            Hỗ trợ
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li>
                                <Link to="/tutorials" className="footer-nav-link">
                                    Hướng dẫn sử dụng
                                </Link>
                            </li>
                            <li>
                                <Link to="/contests" className="footer-nav-link">
                                    Kỳ thi thử
                                </Link>
                            </li>
                            <li>
                                <Link to="/groups" className="footer-nav-link">
                                    Cộng đồng học viên
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '36px auto 0',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    textAlign: 'center',
                    fontSize: '13px',
                    color: '#64748B',
                }}
            >
                <p style={{ margin: 0 }}>
                    © 2026 ITACEDA. Tất cả quyền được bảo lưu. Được thiết kế với ❤️ dành cho lập trình viên.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
