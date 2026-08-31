import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/home-modern.css';

const Contests = () => {
    const [contests, setContests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user] = useState(getUser());
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [selectedContest, setSelectedContest] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const openRegistrationsModal = (contest) => {
        setSelectedContest(contest);
        setModalOpen(true);
    };

    const fetchContests = async () => {
        setLoading(true);
        try {
            const res = await api.get('/contests/');
            setContests(res.data);
        } catch (err) {
            console.error("Failed to fetch contests", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContests();
    }, []);

    const handleRegister = async (contestId) => {
        if (!user) {
            // Redirect to login if not logged in
            navigate('/login');
            return;
        }

        setMessage('');
        setError('');
        try {
            await api.post(`/contests/${contestId}/register`);
            setMessage('Đăng ký tham gia cuộc thi thành công! 🎉');
            // Refresh list
            fetchContests();
        } catch (err) {
            setError(err.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại.');
        }
    };

    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleString('vi-VN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="home-modern-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            
            <div className="bg-glow-1"></div>
            <div className="bg-glow-2"></div>

            <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', width: '100%', padding: '60px 20px', position: 'relative', zIndex: 1 }}>
                
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <div className="hero-pill" style={{ margin: '0 auto 20px' }}>
                        🏆 Các kỳ thi lập trình
                    </div>
                    <h1 className="hero-title-modern" style={{ fontSize: '3rem', margin: '0 auto 16px' }}>
                        Cuộc Thi <span className="text-gradient-modern">Thuật Toán</span>
                    </h1>
                    <p className="hero-desc-modern" style={{ margin: '0 auto', maxWidth: '600px' }}>
                        Thử thách bản thân qua các cuộc thi chất lượng cao, thi đấu trực tiếp với các học viên khác và nâng cao xếp hạng của bạn.
                    </p>
                </div>

                {/* Notifications */}
                {message && (
                    <div style={{ padding: '16px', backgroundColor: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', borderRadius: '12px', marginBottom: '24px', fontWeight: '600', textAlign: 'center' }}>
                        {message}
                    </div>
                )}
                {error && (
                    <div style={{ padding: '16px', backgroundColor: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: '12px', marginBottom: '24px', fontWeight: '600', textAlign: 'center' }}>
                        {error}
                    </div>
                )}

                {/* Contests List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: '#64748b', fontSize: '1.2rem', backgroundColor: 'white', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)' }}>
                            Đang tải danh sách cuộc thi...
                        </div>
                    ) : contests.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: '#64748b', fontSize: '1.2rem', backgroundColor: 'white', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)' }}>
                            Chưa có cuộc thi nào được tạo. Vui lòng quay lại sau!
                        </div>
                    ) : (
                        contests.map((contest) => {
                            let badgeBg = '#f1f5f9';
                            let badgeColor = '#64748b';
                            let badgeText = 'Không xác định';

                            if (contest.status === 'upcoming') {
                                badgeBg = 'var(--bc-orange-tint)';
                                badgeColor = 'var(--bc-orange-700)';
                                badgeText = 'Sắp diễn ra';
                            } else if (contest.status === 'active') {
                                badgeBg = 'var(--bc-teal-tint)';
                                badgeColor = 'var(--bc-teal-700)';
                                badgeText = 'Đang diễn ra 🔥';
                            } else if (contest.status === 'ended') {
                                badgeBg = '#f1f5f9';
                                badgeColor = '#64748b';
                                badgeText = 'Đã kết thúc';
                            }

                            return (
                                <div 
                                    key={contest.id}
                                    style={{ 
                                        backgroundColor: 'white', 
                                        borderRadius: '20px', 
                                        padding: '30px', 
                                        border: '1px solid rgba(0, 0, 0, 0.05)', 
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '20px',
                                        position: 'relative'
                                    }}
                                >
                                    {/* Top Row: Title & Badge */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px' }}>
                                        <div>
                                            <span style={{ 
                                                display: 'inline-block', 
                                                padding: '6px 12px', 
                                                borderRadius: '50px', 
                                                fontSize: '12px', 
                                                fontWeight: '700', 
                                                backgroundColor: badgeBg, 
                                                color: badgeColor,
                                                marginBottom: '12px',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {badgeText}
                                            </span>
                                            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                                                {contest.title}
                                            </h3>
                                        </div>
                                        
                                        <div 
                                            onClick={() => openRegistrationsModal(contest)}
                                            style={{ 
                                                textAlign: 'right', 
                                                fontSize: '14px', 
                                                color: '#3b82f6', 
                                                cursor: 'pointer',
                                                textDecoration: 'underline',
                                                fontWeight: '600'
                                            }}
                                            title="Xem danh sách đăng ký"
                                        >
                                            👤 <strong>{contest.registered_count}</strong> người đăng ký
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p style={{ color: '#475569', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
                                        {contest.description || 'Không có mô tả chi tiết cho cuộc thi này.'}
                                    </p>

                                    {/* Divider */}
                                    <div style={{ height: '1px', backgroundColor: '#f1f5f9' }}></div>

                                    {/* Bottom Row: Time info & Register button */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                            <div style={{ fontSize: '14px', color: '#64748b' }}>
                                                📅 <strong>Bắt đầu:</strong> {formatDate(contest.start_time)}
                                            </div>
                                            <div style={{ fontSize: '14px', color: '#64748b' }}>
                                                🏁 <strong>Kết thúc:</strong> {formatDate(contest.end_time)}
                                            </div>
                                        </div>

                                        <div>
                                            {contest.status === 'ended' ? (
                                                <button 
                                                    disabled 
                                                    style={{ 
                                                        backgroundColor: '#f1f5f9', 
                                                        color: '#94a3b8', 
                                                        border: 'none', 
                                                        padding: '12px 24px', 
                                                        borderRadius: '10px', 
                                                        fontWeight: 'bold', 
                                                        cursor: 'not-allowed' 
                                                    }}
                                                >
                                                    Đã kết thúc
                                                </button>
                                            ) : !user ? (
                                                <button 
                                                    onClick={() => handleRegister(contest.id)}
                                                    className="btn-primary-modern"
                                                    style={{ 
                                                        padding: '12px 24px', 
                                                        fontSize: '14px', 
                                                        boxShadow: 'none',
                                                        backgroundColor: '#3b82f6',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    🔑 Đăng nhập để đăng ký
                                                </button>
                                            ) : contest.is_registered ? (
                                                <button 
                                                    disabled
                                                    style={{ 
                                                        backgroundColor: 'var(--bc-teal-tint)', 
                                                        color: 'var(--bc-teal-700)', 
                                                        border: '1px solid var(--bc-teal)', 
                                                        padding: '12px 24px', 
                                                        borderRadius: '10px', 
                                                        fontWeight: 'bold',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '8px'
                                                    }}
                                                >
                                                    ✓ Đã đăng ký tham gia
                                                </button>
                                            ) : (
                                                <button 
                                                    onClick={() => handleRegister(contest.id)}
                                                    className="btn-primary-modern"
                                                    style={{ 
                                                        padding: '12px 24px', 
                                                        fontSize: '14px', 
                                                        boxShadow: '0 4px 10px rgba(59, 130, 246, 0.2)',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    🏆 Đăng ký tham gia
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                </div>
                            );
                        })
                    )}
                </div>

            </main>
            
            {/* Modal hiển thị danh sách đăng ký public */}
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
                        maxWidth: '450px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        maxHeight: '80vh'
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
                                Học viên đã đăng ký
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
                            {(!selectedContest.registrations || selectedContest.registrations.length === 0) ? (
                                <div style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>Chưa có học viên nào đăng ký cuộc thi này.</div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {selectedContest.registrations.map((reg, idx) => (
                                        <div 
                                            key={reg.id} 
                                            style={{ 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'space-between',
                                                padding: '12px 16px',
                                                backgroundColor: '#f8fafc',
                                                borderRadius: '8px',
                                                border: '1px solid #e2e8f0'
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#64748b', width: '24px' }}>
                                                    #{idx + 1}
                                                </span>
                                                <span style={{ fontWeight: '600', color: '#1e293b' }}>
                                                    {reg.user?.username || 'N/A'}
                                                </span>
                                            </div>
                                            <span style={{
                                                padding: '2px 8px',
                                                borderRadius: '4px',
                                                fontSize: '11px',
                                                fontWeight: 'bold',
                                                backgroundColor: reg.user?.role === 'admin' ? 'var(--bc-coral-tint)' : 'var(--bc-blue-tint)',
                                                color: reg.user?.role === 'admin' ? 'var(--bc-coral)' : 'var(--bc-blue)'
                                            }}>
                                                {reg.user?.role === 'admin' ? 'ADMIN' : 'HỌC VIÊN'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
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
            <Footer />
        </div>
    );
};

export default Contests;
