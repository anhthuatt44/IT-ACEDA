import React, { useRef, useState, useEffect } from 'react';
import { api, getUser, setToken, setUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import UserAvatar from '../components/UserAvatar';

const Profile = () => {
    const [user, setCurrentUser] = useState(getUser());
    const fileInputRef = useRef(null);
    const [uploading, setUploading] = useState(false);
    const [stats, setStats] = useState({ rank: '-', solved: '-' });

    useEffect(() => {
        if (user) {
            api.get('/auth/leaderboard').then(res => {
                const rankings = res.data;
                const myIndex = rankings.findIndex(r => r.user.id === user.id);
                if (myIndex !== -1) {
                    setStats({ rank: myIndex + 1, solved: rankings[myIndex].score });
                } else {
                    setStats({ rank: 'Chưa có', solved: 0 });
                }
            }).catch(console.error);
        }
    }, [user]);

    const handleAvatarUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('avatar', file);

        try {
            const res = await api.post('/auth/avatar', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setToken(res.data.token);
            const newUser = { ...user, avatar_url: res.data.avatar_url };
            setUser(newUser);
            setCurrentUser(newUser);
        } catch (error) {
            console.error(error);
            alert('Lỗi cập nhật avatar.');
        } finally {
            setUploading(false);
        }
    };

    if (!user) {
        return (
            <div className="app-container">
                <Navbar />
                <div style={{ padding: '80px 40px', textAlign: 'center', flex: 1 }}>Vui lòng đăng nhập để xem hồ sơ.</div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="home-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bc-bg-soft)' }}>
            <Navbar />
            
            <main style={{ flex: 1, padding: 'var(--bc-s-7) var(--bc-s-6)', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--bc-s-6)' }}>
                    <h1 style={{ fontSize: 'var(--bc-text-3xl)', fontWeight: 800, color: 'var(--bc-ink-900)', marginBottom: 'var(--bc-s-2)' }}>Hồ Sơ Cá Nhân</h1>
                    <p style={{ color: 'var(--bc-ink-500)', fontSize: 'var(--bc-text-base)' }}>Quản lý thông tin và theo dõi tiến trình học tập của bạn</p>
                </div>

                <div style={{ maxWidth: '650px', margin: '0 auto' }}>
                    <div style={{
                        backgroundColor: 'var(--bc-bg)',
                        borderRadius: 'var(--bc-r-4)',
                        padding: 'var(--bc-s-6)',
                        boxShadow: 'var(--bc-shadow-1)',
                        border: '1px solid var(--bc-ink-100)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                    }}>
                        {/* Avatar Section */}
                        <div style={{ position: 'relative', marginBottom: 'var(--bc-s-4)' }}>
                            <div style={{
                                borderRadius: '50%', padding: '4px', background: 'white',
                                border: '1px solid var(--bc-ink-100)'
                            }}>
                                <UserAvatar user={user} size={100} />
                            </div>
                            
                            <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleAvatarUpload} />
                            
                            <button 
                                onClick={() => fileInputRef.current.click()}
                                disabled={uploading}
                                style={{
                                    position: 'absolute', bottom: '0', right: '0',
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    backgroundColor: 'var(--bc-blue)', color: 'white',
                                    border: 'none', cursor: uploading ? 'wait' : 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    boxShadow: 'var(--bc-shadow-1)',
                                    transition: 'transform 0.2s',
                                    fontSize: '14px'
                                }}
                                title="Đổi ảnh đại diện"
                            >
                                {uploading ? '...' : '📷'}
                            </button>
                        </div>

                        {/* User Info */}
                        <h1 style={{ fontSize: 'var(--bc-text-2xl)', color: 'var(--bc-ink-900)', margin: '0 0 8px 0', fontWeight: '700' }}>
                            {user.username}
                        </h1>
                        <div style={{
                            display: 'inline-block', padding: '4px 12px', borderRadius: 'var(--bc-r-pill)',
                            backgroundColor: user.role === 'admin' ? 'var(--bc-coral-tint)' : 'var(--bc-blue-tint)',
                            color: user.role === 'admin' ? 'var(--bc-coral)' : 'var(--bc-blue)',
                            fontWeight: '600', fontSize: 'var(--bc-text-sm)', marginBottom: 'var(--bc-s-5)'
                        }}>
                            {user.role === 'admin' ? 'Quản trị viên (Admin)' : 'Học viên ITACEDA'}
                        </div>

                        {/* Statistics Grid */}
                        <div style={{
                            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                            gap: 'var(--bc-s-4)', width: '100%'
                        }}>
                            <div style={{
                                padding: 'var(--bc-s-4)', borderRadius: 'var(--bc-r-3)',
                                backgroundColor: 'var(--bc-bg-soft)',
                                border: '1px solid var(--bc-ink-100)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--bc-text-2xl)', fontWeight: '800', color: 'var(--bc-ink-900)', marginBottom: '4px' }}>{stats.rank}</div>
                                <div style={{ color: 'var(--bc-ink-500)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Xếp hạng</div>
                            </div>
                            
                            <div style={{
                                padding: 'var(--bc-s-4)', borderRadius: 'var(--bc-r-3)',
                                backgroundColor: 'var(--bc-bg-soft)',
                                border: '1px solid var(--bc-ink-100)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--bc-text-2xl)', fontWeight: '800', color: 'var(--bc-teal)', marginBottom: '4px' }}>{stats.solved}</div>
                                <div style={{ color: 'var(--bc-ink-500)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Bài đã giải</div>
                            </div>
                            
                            <div style={{
                                padding: 'var(--bc-s-4)', borderRadius: 'var(--bc-r-3)',
                                backgroundColor: 'var(--bc-bg-soft)',
                                border: '1px solid var(--bc-ink-100)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--bc-text-2xl)', fontWeight: '800', color: 'var(--bc-orange)', marginBottom: '4px' }}>🔥</div>
                                <div style={{ color: 'var(--bc-ink-500)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Huy hiệu</div>
                            </div>
                        </div>

                        {/* Streak Tracker */}
                        <div style={{ marginTop: 'var(--bc-s-6)', width: '100%', borderTop: '1px solid var(--bc-ink-100)', paddingTop: 'var(--bc-s-5)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--bc-s-4)' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--bc-ink-900)', fontWeight: '700', margin: 0 }}>
                                    Lịch sử hoạt động (Tháng này)
                                </h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--bc-orange)', fontWeight: 'bold' }}>
                                    🔥 Đang giữ Streak: 7 ngày
                                </div>
                            </div>
                            
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(7, 1fr)',
                                gap: '8px',
                                backgroundColor: '#f8fafc',
                                padding: 'var(--bc-s-4)',
                                borderRadius: 'var(--bc-r-3)',
                                border: '1px solid var(--bc-ink-100)'
                            }}>
                                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(day => (
                                    <div key={day} style={{ textAlign: 'center', fontSize: '11px', fontWeight: 'bold', color: 'var(--bc-ink-400)' }}>{day}</div>
                                ))}
                                
                                {/* Padding for start of month (Mock: month starts on Wednesday) */}
                                <div style={{ aspectRatio: '1', borderRadius: '6px', backgroundColor: 'transparent' }}></div>
                                <div style={{ aspectRatio: '1', borderRadius: '6px', backgroundColor: 'transparent' }}></div>
                                
                                {Array.from({ length: 31 }).map((_, i) => {
                                    // Mock data: solved a lot, solved a little, didn't solve
                                    const mockVal = Math.random();
                                    let levelVal = 0; // none
                                    
                                    // Giả lập dữ liệu cho đến ngày hiện tại
                                    if (i < 24) { 
                                        if (mockVal > 0.8) levelVal = 3; // high
                                        else if (mockVal > 0.4) levelVal = 2; // medium
                                        else if (mockVal > 0.1) levelVal = 1; // low
                                    }
                                    
                                    const bgColors = [
                                        '#e2e8f0', // 0: no activity
                                        '#bbf7d0', // 1: low
                                        '#22c55e', // 2: med
                                        '#15803d'  // 3: high
                                    ];
                                    
                                    return (
                                        <div 
                                            key={i}
                                            title={`Ngày ${i+1}: ${levelVal > 0 ? 'Có hoạt động' : 'Chưa có hoạt động'}`}
                                            style={{ 
                                                aspectRatio: '1', 
                                                borderRadius: '6px', 
                                                backgroundColor: bgColors[levelVal],
                                                cursor: 'pointer',
                                                transition: 'transform 0.1s',
                                                border: levelVal === 0 ? '1px solid #cbd5e1' : 'none'
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        ></div>
                                    );
                                })}
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '12px', color: 'var(--bc-ink-500)', fontWeight: 'bold' }}>
                                <span>Ít</span>
                                <div style={{ width: '14px', height: '14px', backgroundColor: '#e2e8f0', borderRadius: '3px', border: '1px solid #cbd5e1' }}></div>
                                <div style={{ width: '14px', height: '14px', backgroundColor: '#bbf7d0', borderRadius: '3px' }}></div>
                                <div style={{ width: '14px', height: '14px', backgroundColor: '#22c55e', borderRadius: '3px' }}></div>
                                <div style={{ width: '14px', height: '14px', backgroundColor: '#15803d', borderRadius: '3px' }}></div>
                                <span>Nhiều</span>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Profile;
