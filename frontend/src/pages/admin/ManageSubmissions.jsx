import { useEffect, useState } from 'react';
import { api } from '../../utils/auth';

const ManageSubmissions = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/submissions')
            .then(res => {
                setSubmissions(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load submissions", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading submissions...</div>;

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div className="breadcrumb">Đơn nộp bài &gt; Quản lý đơn nộp</div>
                <h1 className="page-title">Danh sách bài nộp</h1>
                <p className="page-subtitle">Theo dõi lịch sử nộp bài của học sinh và kết quả chấm điểm.</p>
            </div>
            
            <div className="admin-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 className="admin-card-title" style={{ marginBottom: 0 }}>Tất cả bài nộp</h3>
                    <div style={{ padding: '6px 16px', backgroundColor: 'var(--bc-orange-tint)', color: 'var(--bc-orange-700)', borderRadius: '50px', fontSize: '13px', fontWeight: '600' }}>
                        • {submissions.length} bài nộp
                    </div>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>MÃ NỘP BÀI</th>
                            <th>NGƯỜI DÙNG</th>
                            <th>BÀI TẬP</th>
                            <th>NGÔN NGỮ</th>
                            <th>TRẠNG THÁI</th>
                            <th>THỜI GIAN</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submissions.map(sub => (
                            <tr key={sub.id}>
                                <td style={{ fontWeight: '600', color: 'var(--bc-blue)' }}>#{sub.id}</td>
                                <td style={{ fontWeight: '500' }}>{sub.user?.username}</td>
                                <td>{sub.problem?.title}</td>
                                <td>{sub.language}</td>
                                <td>
                                    <span className={`status-badge ${sub.status === 'Accepted' ? 'success' : 'error'}`}>
                                        {sub.status === 'Accepted' ? 'Đã thành công' : sub.status}
                                    </span>
                                </td>
                                <td>{new Date(sub.created_at).toLocaleString()}</td>
                            </tr>
                        ))}
                        {submissions.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--bc-ink-300)' }}>Chưa có bài nộp nào trên hệ thống.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageSubmissions;
