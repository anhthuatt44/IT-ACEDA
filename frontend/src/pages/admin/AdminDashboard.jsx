import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/auth';
import UserAvatar from '../../components/UserAvatar';

const STAT_CARDS = [
    {
        key: 'users',
        label: 'TỔNG KHÁCH HÀNG',
        sub: 'Đã đăng ký tài khoản',
        icon: '👤',
        color: 'var(--bc-orange)',
        tint: 'var(--bc-orange-tint)',
        border: 'var(--bc-orange)',
        defaultVal: 0,
    },
    {
        key: 'active',
        label: 'BÀI TẬP HOẠT ĐỘNG',
        sub: 'Đang triển khai',
        icon: '📝',
        color: 'var(--bc-teal)',
        tint: 'var(--bc-teal-tint)',
        border: 'var(--bc-teal)',
        defaultVal: 0,
    },
    {
        key: 'pending',
        label: 'YÊU CẦU MỚI',
        sub: 'Cần xử lý',
        icon: '⚡',
        color: '#f59e0b',
        tint: '#fef3c7',
        border: '#f59e0b',
        defaultVal: 0,
    },
    {
        key: 'submissions',
        label: 'BÀI NỘP HÔM NAY',
        sub: 'Lượt nộp trong ngày',
        icon: '📋',
        color: 'var(--bc-coral)',
        tint: 'var(--bc-coral-tint)',
        border: 'var(--bc-coral)',
        defaultVal: 0,
    },
];

const AdminDashboard = () => {
    const [stats, setStats] = useState({ users: 0, active: 0, pending: 0, submissions: 0 });
    const [requests, setRequests] = useState([]);
    const [problems, setProblems] = useState([]);
    const [contests, setContests] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedContest, setSelectedContest] = useState(null);
    const [registrations, setRegistrations] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);

    useEffect(() => {
        Promise.all([
            api.get('/admin/users').catch(() => ({ data: [] })),
            api.get('/admin/submissions').catch(() => ({ data: [] })),
            api.get('/admin/problems').catch(() => ({ data: [] })),
            api.get('/contests/').catch(() => ({ data: [] })),
        ]).then(([usersRes, subsRes, probsRes, contestsRes]) => {
            const users = usersRes.data || [];
            const subs = subsRes.data || [];
            const probs = probsRes.data || [];
            const conts = contestsRes.data || [];
            const today = new Date().toDateString();
            const todaySubs = subs.filter(s => new Date(s.created_at).toDateString() === today);
            setStats({
                users: users.length,
                active: probs.length,
                pending: subs.filter(s => s.status === 'Pending').length,
                submissions: todaySubs.length,
            });
            setRequests(subs.slice(0, 5));
            setProblems(probs);
            setContests(conts);
            setLoading(false);
        });
    }, []);

    const handleViewRegistrations = async (contest) => {
        setSelectedContest(contest);
        setModalOpen(true);
        setModalLoading(true);
        setRegistrations([]);
        try {
            const res = await api.get(`/admin/contests/${contest.id}/registrations`);
            setRegistrations(res.data);
        } catch (err) {
            console.error("Failed to fetch registrations", err);
        } finally {
            setModalLoading(false);
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <p className="breadcrumb">Tổng quan › Bảng điều khiển</p>
                <h1 className="page-title">Bảng điều khiển</h1>
                <p className="page-subtitle">Chào mừng trở lại! Đây là tổng quan hệ thống của bạn hôm nay.</p>
            </div>

            <div className="stat-grid">
                {STAT_CARDS.map((card) => (
                    <div
                        key={card.key}
                        className="stat-card"
                        style={{ borderTop: `4px solid ${card.border}` }}
                    >
                        <div className="stat-card-top">
                            <div className="stat-icon-wrap" style={{ background: card.tint, color: card.color }}>
                                {card.icon}
                            </div>
                            <span className="stat-label">{card.label}</span>
                        </div>
                        <div className="stat-value">
                            {loading ? '—' : stats[card.key]}
                        </div>
                        <div className="stat-sub">{card.sub}</div>
                    </div>
                ))}
            </div>

            <div className="admin-card">
                <div className="admin-card-header">
                    <h3 className="admin-card-title" style={{ marginBottom: 0 }}>Bài nộp mới nhất</h3>
                    <Link to="/admin/submissions" className="btn-view-all">Xem tất cả →</Link>
                </div>

                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>HỌC SINH</th>
                            <th>BÀI TẬP</th>
                            <th>NGÔN NGỮ</th>
                            <th>TRẠNG THÁI</th>
                            <th>THỜI GIAN</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && requests.length === 0 && (
                            <tr>
                                <td colSpan="5" className="empty-row">Chưa có bài nộp nào.</td>
                            </tr>
                        )}
                        {requests.map((sub) => (
                            <tr key={sub.id} className="table-row-hover">
                                <td>
                                    <div className="user-cell" style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                        <UserAvatar user={sub.user} size={32} />
                                        <span className="user-name">{sub.user?.username || 'N/A'}</span>
                                    </div>
                                </td>
                                <td className="cell-muted">{sub.problem?.title || '—'}</td>
                                <td>
                                    <span className="lang-badge">{sub.language}</span>
                                </td>
                                <td>
                                    <span className={`status-badge ${sub.status === 'Accepted' ? 'success' : 'error'}`}>
                                        {sub.status === 'Accepted' ? '✔ Accepted' : sub.status}
                                    </span>
                                </td>
                                <td className="cell-muted">
                                    {new Date(sub.created_at).toLocaleString('vi-VN')}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="admin-card" style={{marginTop: '20px'}}>
                <div className="admin-card-header">
                    <h3 className="admin-card-title" style={{ marginBottom: 0 }}>Danh sách bài tập</h3>
                    <Link to="/admin/problems/create" className="btn-primary" style={{textDecoration: 'none', padding: '6px 12px'}}>+ Thêm bài mới</Link>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>TÊN BÀI TẬP</th>
                            <th>THỜI GIAN</th>
                            <th>BỘ NHỚ</th>
                            <th>TESTCASES</th>
                            <th>THAO TÁC</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && problems.length === 0 && (
                            <tr>
                                <td colSpan="6" className="empty-row">Chưa có bài tập nào.</td>
                            </tr>
                        )}
                        {problems.map((p) => (
                            <tr key={p.id} className="table-row-hover">
                                <td>#{p.id}</td>
                                <td style={{fontWeight: 600, color: 'var(--bc-blue-700)'}}>{p.title}</td>
                                <td>{p.time_limit}s</td>
                                <td>{p.memory_limit}MB</td>
                                <td>{p.testcases?.length || 0} tests</td>
                                <td>
                                    <Link to={`/admin/problems/edit/${p.id}`} className="btn-secondary" style={{textDecoration: 'none', padding: '4px 8px', fontSize: '0.85rem'}}>
                                        ✎ Sửa & Testcases
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Danh sách cuộc thi */}
            <div className="admin-card" style={{marginTop: '20px'}}>
                <div className="admin-card-header">
                    <h3 className="admin-card-title" style={{ marginBottom: 0 }}>Danh sách cuộc thi</h3>
                    <Link to="/admin/contests" className="btn-primary" style={{textDecoration: 'none', padding: '6px 12px'}}>+ Tạo cuộc thi mới</Link>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>TÊN CUỘC THI</th>
                            <th>BẮT ĐẦU</th>
                            <th>KẾT THÚC</th>
                            <th>TRẠNG THÁI</th>
                            <th>ĐĂNG KÝ</th>
                            <th>THAO TÁC</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && contests.length === 0 && (
                            <tr>
                                <td colSpan="7" className="empty-row">Chưa có cuộc thi nào.</td>
                            </tr>
                        )}
                        {contests.map((c) => {
                            let statusText = 'Sắp diễn ra';
                            let statusColor = 'var(--bc-orange-700)';
                            if (c.status === 'active') {
                                statusText = 'Đang diễn ra';
                                statusColor = 'var(--bc-teal-700)';
                            } else if (c.status === 'ended') {
                                statusText = 'Đã kết thúc';
                                statusColor = '#64748b';
                            }
                            
                            return (
                                <tr key={c.id} className="table-row-hover">
                                    <td>#{c.id}</td>
                                    <td style={{fontWeight: 600, color: 'var(--bc-blue-700)'}}>{c.title}</td>
                                    <td>{new Date(c.start_time).toLocaleString('vi-VN')}</td>
                                    <td>{new Date(c.end_time).toLocaleString('vi-VN')}</td>
                                    <td>
                                        <span style={{ color: statusColor, fontWeight: 'bold', fontSize: '13px' }}>{statusText}</span>
                                    </td>
                                    <td><strong>{c.registered_count}</strong> học viên</td>
                                    <td>
                                        <button 
                                            onClick={() => handleViewRegistrations(c)} 
                                            className="btn-secondary" 
                                            style={{
                                                padding: '4px 8px', 
                                                fontSize: '0.85rem', 
                                                border: '1px solid #cbd5e1',
                                                borderRadius: '4px',
                                                background: 'white',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            👁 Xem đăng ký
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Modal hiển thị danh sách đăng ký */}
            {modalOpen && selectedContest && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(15, 23, 42, 0.6)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 9999,
                    padding: '20px'
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        width: '100%',
                        maxWidth: '600px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        maxHeight: '85vh'
                    }}>
                        {/* Modal Header */}
                        <div style={{
                            padding: '20px 24px',
                            borderBottom: '1px solid #f1f5f9',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            background: '#f8fafc'
                        }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                                Danh sách đăng ký: {selectedContest.title}
                            </h3>
                            <button 
                                onClick={() => setModalOpen(false)}
                                style={{
                                    border: 'none',
                                    background: 'none',
                                    fontSize: '20px',
                                    cursor: 'pointer',
                                    color: '#94a3b8',
                                    padding: '4px 8px'
                                }}
                            >
                                ✕
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
                            {modalLoading ? (
                                <div style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>Đang tải danh sách...</div>
                            ) : registrations.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>Chưa có học viên nào đăng ký cuộc thi này.</div>
                            ) : (
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontWeight: 'bold' }}>
                                            <th style={{ padding: '10px 12px' }}>HỌC VIÊN</th>
                                            <th style={{ padding: '10px 12px' }}>VAI TRÒ</th>
                                            <th style={{ padding: '10px 12px', textAlign: 'right' }}>THỜI GIAN ĐĂNG KÝ</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {registrations.map((reg) => (
                                            <tr key={reg.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                                <td style={{ padding: '10px 12px', fontWeight: '600', color: '#1e293b' }}>
                                                    {reg.user?.username || 'N/A'}
                                                </td>
                                                <td style={{ padding: '10px 12px' }}>
                                                    <span style={{
                                                        padding: '2px 8px',
                                                        borderRadius: '4px',
                                                        fontSize: '11px',
                                                        fontWeight: 'bold',
                                                        backgroundColor: reg.user?.role === 'admin' ? 'var(--bc-coral-tint)' : 'var(--bc-blue-tint)',
                                                        color: reg.user?.role === 'admin' ? 'var(--bc-coral)' : 'var(--bc-blue)'
                                                    }}>
                                                        {reg.user?.role === 'admin' ? 'ADMIN' : 'HỌC SINH'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '10px 12px', textAlign: 'right', color: '#64748b' }}>
                                                    {new Date(reg.registered_at).toLocaleString('vi-VN')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div style={{
                            padding: '16px 24px',
                            borderTop: '1px solid #f1f5f9',
                            textAlign: 'right',
                            background: '#f8fafc'
                        }}>
                            <button 
                                onClick={() => setModalOpen(false)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '6px',
                                    border: '1px solid #cbd5e1',
                                    background: 'white',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    color: '#475569'
                                }}
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
