import React, { useEffect, useState } from 'react';
import { api } from '../utils/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import UserAvatar from '../components/UserAvatar';

const O = '#FF6B00';
const OL = '#FFF4EB';
const TABS = ['Tuần', 'Tháng', 'Quý', 'Toàn thời gian'];

const medalStyle = (rank) => {
  if (rank === 1) return { icon: '🥇', color: '#F59E0B', bg: '#FFFBEB' };
  if (rank === 2) return { icon: '🥈', color: '#94A3B8', bg: '#F8FAFC' };
  if (rank === 3) return { icon: '🥉', color: '#CD7C3A', bg: '#FFF7ED' };
  return { icon: `#${rank}`, color: '#6B7280', bg: '#F9FAFB' };
};

const Leaderboard = () => {
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('Tuần');

  useEffect(() => {
    api.get('/auth/leaderboard')
      .then(res => {
        setRankings(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const top3 = rankings.slice(0, 3);
  const rest = rankings.slice(3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F8FAFC', fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '36px 24px 80px', boxSizing: 'border-box' }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: '#111827', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
              🏆 Bảng Vàng Thành Tích
            </h1>
            <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>
              Vinh danh những lập trình viên xuất sắc nhất hệ thống
            </p>
          </div>

          {/* Time filter tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 36, flexWrap: 'wrap' }}>
            {TABS.map(t => {
              const isActive = tab === t;
              return (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 99,
                    border: `1.5px solid ${isActive ? O : '#E2E8F0'}`,
                    background: isActive ? O : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#374151',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    boxShadow: isActive ? '0 2px 8px rgba(255, 107, 0, 0.25)' : 'none'
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>

          {/* Content States */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E2E8F0' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#6B7280' }}>Đang tải dữ liệu xếp hạng...</div>
            </div>
          ) : rankings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E2E8F0' }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>🎯</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 6 }}>Chưa có dữ liệu xếp hạng</div>
              <div style={{ fontSize: 14, color: '#6B7280' }}>Hãy là người đầu tiên giải bài và ghi tên vào bảng vàng!</div>
            </div>
          ) : (
            <>
              {/* Top 3 Podium */}
              {top3.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 16, marginBottom: 36, marginTop: 12 }}>
                  {[1, 0, 2].map((rankIndex, podiumIdx) => {
                    const u = top3[rankIndex];
                    const actualRank = rankIndex + 1;
                    const heights = [120, 150, 100];
                    const m = medalStyle(actualRank);

                    if (!u) return null;

                    return (
                      <div key={u.user?.id || actualRank} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 100 }}>
                        <div style={{ fontSize: 26, marginBottom: 2 }}>{m.icon}</div>
                        <div style={{ position: 'relative' }}>
                          <UserAvatar
                            user={u.user}
                            size={56}
                            style={{
                              border: `3px solid ${m.color}`,
                              boxShadow: actualRank === 1 ? '0 4px 14px rgba(245, 158, 11, 0.25)' : '0 2px 8px rgba(0,0,0,0.06)'
                            }}
                          />
                          {u.user?.role === 'admin' && (
                            <span style={{
                              position: 'absolute',
                              bottom: -4,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              fontSize: 9,
                              background: '#EF4444',
                              color: '#FFFFFF',
                              padding: '1px 5px',
                              borderRadius: 4,
                              fontWeight: 700,
                              whiteSpace: 'nowrap'
                            }}>
                              Admin
                            </span>
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: '#111827',
                            textAlign: 'center',
                            maxWidth: 96,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                          title={u.user?.username}
                        >
                          {u.user?.username}
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: O }}>
                          {u.score} bài giải
                        </div>
                        <div
                          style={{
                            width: 90,
                            height: heights[podiumIdx],
                            background: actualRank === 1 ? O : '#F3F4F6',
                            borderRadius: '8px 8px 0 0',
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'center',
                            paddingTop: 8,
                            boxShadow: actualRank === 1 ? '0 4px 12px rgba(255, 107, 0, 0.25)' : 'none'
                          }}
                        >
                          <span style={{ fontSize: 18, fontWeight: 900, color: actualRank === 1 ? '#FFFFFF' : '#9CA3AF' }}>
                            #{actualRank}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Rest of leaderboard */}
              {rest.length > 0 && (
                <div style={{ background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E2E8F0', overflow: 'hidden', marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  {rest.map((row, i) => (
                    <div
                      key={row.user?.id || i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '14px 20px',
                        borderBottom: i < rest.length - 1 ? '1px solid #F3F4F6' : 'none',
                        transition: 'background 0.15s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#FAFAFA'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          background: '#F3F4F6',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 12,
                          fontWeight: 700,
                          color: '#6B7280',
                          flexShrink: 0
                        }}
                      >
                        #{i + 4}
                      </div>
                      <UserAvatar user={row.user} size={36} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>
                            {row.user?.username}
                          </span>
                          {row.user?.role === 'admin' && (
                            <span style={{ fontSize: 10, background: '#EF4444', color: '#FFFFFF', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>
                              Admin
                            </span>
                          )}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: O }}>
                          {row.score}
                        </div>
                        <div style={{ fontSize: 11, color: '#9CA3AF' }}>bài giải</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Leaderboard;
