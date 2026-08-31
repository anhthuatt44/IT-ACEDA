import React, { useEffect, useState } from 'react';
import { api } from '../utils/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import UserAvatar from '../components/UserAvatar';

const Leaderboard = () => {
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/auth/leaderboard')
      .then(res => {
        setRankings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content" style={{ display: 'flex', justifyContent: 'center', backgroundColor: '#f5f7fb' }}>
        <div style={{ width: '100%', maxWidth: '800px', padding: '40px 20px' }}>

          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '10px' }}>🏆 Bảng Vàng Thành Tích</h1>
            <p style={{ color: '#7f8c8d' }}>Vinh danh những lập trình viên xuất sắc nhất hệ thống</p>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eaeaea' }}>
                <tr>
                  <th style={{ padding: '16px 24px', color: '#555' }}>Hạng</th>
                  <th style={{ padding: '16px 24px', color: '#555' }}>Người chơi</th>
                  <th style={{ padding: '16px 24px', color: '#555', textAlign: 'right' }}>Số bài đã giải</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: '#888' }}>Đang tải dữ liệu...</td>
                  </tr>
                ) : rankings.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: '#888' }}>Chưa có dữ liệu xếp hạng.</td>
                  </tr>
                ) : rankings.map((row, index) => {
                  let rankMedal = `#${index + 1}`;
                  if (index === 0) rankMedal = '🥇';
                  if (index === 1) rankMedal = '🥈';
                  if (index === 2) rankMedal = '🥉';

                  return (
                    <tr key={row.user.id} style={{ borderBottom: '1px solid #f0f0f0', transition: 'background 0.2s', ':hover': { backgroundColor: '#f9f9f9' } }}>
                      <td style={{ padding: '16px 24px', fontSize: index < 3 ? '2rem' : '1.2rem', fontWeight: 'bold', color: index < 3 ? 'inherit' : '#95a5a6', width: '80px', textAlign: 'center' }}>
                        {rankMedal}
                      </td>
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <UserAvatar user={row.user} size={48} />
                          <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#34495e' }}>{row.user.username}</span>
                          {row.user.role === 'admin' && <span style={{ fontSize: '0.75rem', background: 'var(--bc-coral)', color: 'white', padding: '2px 6px', borderRadius: '4px' }}>Admin</span>}
                        </div>
                      </td>
                      <td style={{ padding: '16px 24px', textAlign: 'right', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--bc-teal-700)' }}>
                        {row.score}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Leaderboard;
