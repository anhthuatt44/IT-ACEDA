import { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { getUser, removeToken, removeUser } from '../../utils/auth';
import '../../styles/admin.css';

import UserAvatar from '../../components/UserAvatar';

const NAV_ITEMS = [
    { to: '/admin', label: 'Tổng quan', icon: '⊞', exact: true },
    { to: '/admin/users', label: 'Khách hàng', icon: '👤' },
    { to: '/admin/problems/create', label: 'Bài tập', icon: '📝' },
    { to: '/admin/submissions', label: 'Đơn nộp bài', icon: '📋', badge: null },
    { to: '/admin/contests', label: 'Cuộc thi', icon: '🏆' },
];

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = getUser();
    const [time, setTime] = useState(new Date());
    const [profileOpen, setProfileOpen] = useState(false);

    useEffect(() => {
        if (!user || user.role !== 'admin') navigate('/login');
    }, [user, navigate]);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (!user || user.role !== 'admin') return null;

    const handleLogout = () => {
        removeToken();
        removeUser();
        navigate('/login');
    };

    const formatTime = (d) =>
        d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

    const isActive = (item) =>
        item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);

    return (
        <div className="admin-layout">
            <header className="admin-header">
                <div className="admin-brand">
                    <Link to="/admin" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="logo-text">ITACEDA</span>
                    </Link>
                    <span className="badge">ADMIN</span>
                </div>

                <nav className="admin-nav-top">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={`admin-nav-item${isActive(item) ? ' active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span>{item.label}</span>
                            {item.badge != null && (
                                <span className="nav-badge">{item.badge}</span>
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="admin-header-right">
                    <div className="admin-clock">
                        <span className="clock-icon">🕐</span>
                        <span className="clock-time">{formatTime(time)}</span>
                    </div>

                    <div className="admin-profile-wrap" onClick={() => setProfileOpen(!profileOpen)}>
                        <UserAvatar user={user} size={32} />
                        <span className="username">{user.username}</span>
                        <span className="caret">▾</span>

                        {profileOpen && (
                            <div className="profile-dropdown">
                                <Link to="/" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                                    🏠 Về trang chủ
                                </Link>
                                <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                                    🚪 Đăng xuất
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="admin-main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
