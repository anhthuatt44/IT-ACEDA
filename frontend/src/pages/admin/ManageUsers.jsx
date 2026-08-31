import { useEffect, useState } from 'react';
import { api } from '../../utils/auth';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/users')
            .then(res => {
                setUsers(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load users", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading users...</div>;

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div className="breadcrumb">Khách hàng &gt; Quản lý người dùng</div>
                <h1 className="page-title">Danh sách khách hàng</h1>
                <p className="page-subtitle">Danh sách các tài khoản học sinh và admin trên hệ thống.</p>
            </div>
            
            <div className="admin-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 className="admin-card-title" style={{ marginBottom: 0 }}>Tất cả người dùng</h3>
                    <div style={{ padding: '6px 16px', backgroundColor: 'var(--bc-orange-tint)', color: 'var(--bc-orange-700)', borderRadius: '50px', fontSize: '13px', fontWeight: '600' }}>
                        • {users.length} người dùng
                    </div>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>MÃ ID</th>
                            <th>TÀI KHOẢN</th>
                            <th>VAI TRÒ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td style={{ fontWeight: '600', color: 'var(--bc-blue)' }}>#{user.id}</td>
                                <td style={{ fontWeight: '500' }}>{user.username}</td>
                                <td><span className={`role-badge ${user.role}`}>{user.role === 'admin' ? 'Quản trị viên' : 'Học sinh'}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;
