import { useEffect, useState } from 'react';
import { api } from '../../utils/auth';

const ManageContests = () => {
    const [contests, setContests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        start_time: '',
        end_time: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Modal state
    const [selectedContest, setSelectedContest] = useState(null);
    const [registrations, setRegistrations] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);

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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (new Date(formData.end_time) <= new Date(formData.start_time)) {
            setError('Thời gian kết thúc phải sau thời gian bắt đầu!');
            return;
        }

        try {
            await api.post('/admin/contests', formData);
            setSuccess('Cuộc thi đã được tạo thành công! 🏆');
            setFormData({
                title: '',
                description: '',
                start_time: '',
                end_time: ''
            });
            fetchContests(); // Refresh list
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Lỗi khi tạo cuộc thi.');
        }
    };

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

    const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px' };
    const inputStyle = { width: '100%', padding: '10px 12px', fontSize: '14px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none' };

    return (
        <div className="admin-page">
            <div className="admin-page-header" style={{ marginBottom: '20px' }}>
                <div className="breadcrumb">Quản lý cuộc thi &gt; Danh sách & Tạo mới</div>
                <h1 className="page-title" style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Quản lý cuộc thi</h1>
                <p className="page-subtitle" style={{ fontSize: '13px' }}>Xem danh sách cuộc thi, số lượng đăng ký và tạo các kỳ thi lập trình mới.</p>
            </div>

            {/* Main content grid: 2 columns on desktop */}
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                
                {/* Column 1: Contests List */}
                <div style={{ flex: '2 1 600px', minWidth: '350px' }}>
                    <div className="admin-card" style={{ padding: '20px' }}>
                        <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>Danh sách cuộc thi đã tạo</h3>
                        
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>TÊN CUỘC THI</th>
                                    <th>THỜI GIAN</th>
                                    <th>TRẠNG THÁI</th>
                                    <th>ĐĂNG KÝ</th>
                                    <th>THAO TÁC</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="empty-row">Đang tải cuộc thi...</td>
                                    </tr>
                                ) : contests.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="empty-row">Chưa có cuộc thi nào được tạo.</td>
                                    </tr>
                                ) : (
                                    contests.map((c) => {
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
                                                <td style={{ fontWeight: 600, color: 'var(--bc-blue-700)' }}>{c.title}</td>
                                                <td style={{ fontSize: '12px' }}>
                                                    <div><strong>BĐ:</strong> {new Date(c.start_time).toLocaleString('vi-VN')}</div>
                                                    <div><strong>KT:</strong> {new Date(c.end_time).toLocaleString('vi-VN')}</div>
                                                </td>
                                                <td>
                                                    <span style={{ color: statusColor, fontWeight: 'bold', fontSize: '12px' }}>{statusText}</span>
                                                </td>
                                                <td><strong>{c.registered_count}</strong> học viên</td>
                                                <td>
                                                    <button 
                                                        onClick={() => handleViewRegistrations(c)} 
                                                        className="btn-secondary" 
                                                        style={{
                                                            padding: '6px 10px', 
                                                            fontSize: '0.8rem', 
                                                            border: '1px solid #cbd5e1',
                                                            borderRadius: '6px',
                                                            background: 'white',
                                                            cursor: 'pointer',
                                                            fontWeight: '600'
                                                        }}
                                                    >
                                                        👁 Xem đăng ký
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Column 2: Create Contest Form */}
                <div style={{ flex: '1 1 300px', minWidth: '300px' }}>
                    <div className="admin-card" style={{ padding: '20px', borderTop: '4px solid var(--bc-orange)' }}>
                        <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>Tạo cuộc thi mới</h3>
                        
                        {error && <div style={{ padding: '10px', backgroundColor: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: '6px', marginBottom: '15px', fontSize: '13px', fontWeight: '600' }}>{error}</div>}
                        {success && <div style={{ padding: '10px', backgroundColor: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', borderRadius: '6px', marginBottom: '15px', fontSize: '13px', fontWeight: '600' }}>{success}</div>}

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <div>
                                <label style={labelStyle}>Tên cuộc thi</label>
                                <input 
                                    type="text" 
                                    name="title" 
                                    value={formData.title} 
                                    onChange={handleChange} 
                                    required 
                                    style={inputStyle} 
                                    placeholder="Kỳ thi Tin học Trẻ 2026"
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Thời gian bắt đầu</label>
                                <input 
                                    type="datetime-local" 
                                    name="start_time" 
                                    value={formData.start_time} 
                                    onChange={handleChange} 
                                    required 
                                    style={inputStyle} 
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Thời gian kết thúc</label>
                                <input 
                                    type="datetime-local" 
                                    name="end_time" 
                                    value={formData.end_time} 
                                    onChange={handleChange} 
                                    required 
                                    style={inputStyle} 
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Mô tả cuộc thi</label>
                                <textarea 
                                    name="description" 
                                    value={formData.description} 
                                    onChange={handleChange} 
                                    rows="4" 
                                    style={{ ...inputStyle, resize: 'vertical' }}
                                    placeholder="Thể lệ và yêu cầu đề bài..."
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                style={{ 
                                    background: 'var(--bc-orange)', 
                                    color: 'white', 
                                    border: 'none', 
                                    padding: '10px', 
                                    borderRadius: '6px', 
                                    fontSize: '14px', 
                                    fontWeight: 'bold', 
                                    cursor: 'pointer',
                                    marginTop: '8px'
                                }}
                            >
                                🏆 Tạo Cuộc Thi
                            </button>
                        </form>
                    </div>
                </div>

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
                        maxWidth: '550px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        maxHeight: '85vh'
                    }}>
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
                                                        {reg.user?.role === 'admin' ? 'ADMIN' : 'HỌC KHÁCH'}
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

export default ManageContests;
