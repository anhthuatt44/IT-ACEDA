import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUser, removeToken, removeUser } from '../utils/auth';
import UserAvatar from './UserAvatar';

const Navbar = () => {
    const [user] = useState(getUser());
    const [menuOpen, setMenuOpen] = useState(false);

    // Close menu on route change or resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) setMenuOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const handleLogout = () => {
        removeToken();
        removeUser();
        window.location.reload();
    };

    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { to: '/', icon: '🏠', label: 'Trang chủ' },
        { to: '/course', icon: '📚', label: 'Khóa học' },
        { to: '/problems', icon: '📖', label: 'Bài tập' },
        { to: '/rank', icon: '📈', label: 'Xếp hạng' },
        { to: '/groups', icon: '👥', label: 'Nhóm' },
        { to: '/contests', icon: '🏆', label: 'Cuộc thi' },
        { to: '/tutorials', icon: 'ℹ️', label: 'Hướng dẫn' },
    ];

    return (
        <>
            <header className="main-header">
                <div className="header-left">
                    {/* Hamburger button — visible only on mobile via CSS */}
                    <button
                        className="hamburger-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
                        <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
                        <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
                    </button>

                    {/* Desktop nav links */}
                    {navLinks.map(link => (
                        <Link key={link.to} to={link.to} className="nav-item nav-desktop">
                            <span className="nav-icon">{link.icon}</span> {link.label}
                        </Link>
                    ))}
                </div>
                
                <div className="header-right">
                    {user ? (
                        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                            <Link to="/profile" style={{display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'inherit'}}>
                                <UserAvatar user={user} size={36} />
                                <span className="welcome-text" style={{margin: 0}}>Chào, {user.username}</span>
                            </Link>
                            {user.role === 'admin' && <Link to="/admin" className="nav-item nav-desktop">Admin</Link>}
                            <button onClick={handleLogout} className="btn-login" style={{border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px 8px', fontSize: '0.85rem'}}>Đăng xuất</button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="btn-login">Đăng nhập</Link>
                            <Link to="/register" className="btn-register">Đăng ký</Link>
                        </>
                    )}
                </div>
            </header>

            {/* Mobile slide-in overlay */}
            {menuOpen && <div className="mobile-overlay" onClick={closeMenu}></div>}
            <nav className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
                <div className="mobile-drawer-header">
                    <span style={{ fontWeight: 800, fontSize: '18px', color: 'var(--bc-ink-900)' }}>📋 Menu</span>
                    <button className="mobile-close-btn" onClick={closeMenu}>✕</button>
                </div>
                {navLinks.map(link => (
                    <Link key={link.to} to={link.to} className="mobile-nav-item" onClick={closeMenu}>
                        <span className="nav-icon">{link.icon}</span> {link.label}
                    </Link>
                ))}
                {user && user.role === 'admin' && (
                    <Link to="/admin" className="mobile-nav-item" onClick={closeMenu}>
                        <span className="nav-icon">⚙️</span> Admin
                    </Link>
                )}
            </nav>
        </>
    );
};

export default Navbar;
