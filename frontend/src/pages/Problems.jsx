import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/home.css';

const MOCK_TAGS = ['TẤT CẢ', 'Toán học', 'Tham lam', 'Đồ thị', 'Quy hoạch động', 'Cây phân đoạn', 'Sắp xếp', 'Tìm kiếm', 'Cấu trúc dữ liệu', 'Chuỗi'];

const getMockProblemData = (id) => {
    const tagsList = [
        ['Toán học'], ['Tham lam', 'Cấu trúc dữ liệu'], ['Đồ thị', 'Tìm kiếm'], 
        ['Quy hoạch động'], ['Chuỗi', 'Toán học'], ['Cây phân đoạn', 'Mảng'],
        ['Sắp xếp', 'Tìm kiếm']
    ];
    
    const tags = tagsList[id % tagsList.length];
    
    // Generate some fake stats
    const total = 10 + (id * 7) % 150;
    const solved = Math.floor(total * ((id % 10 + 1) / 11));
    const percent = total > 0 ? Math.round((solved / total) * 100) : 0;
    
    let colorClass = 'var(--bc-teal)';
    if (percent < 30) colorClass = 'var(--bc-coral)';
    else if (percent < 60) colorClass = 'var(--bc-orange)';

    return { tags, stats: { total, solved, percent, colorClass } };
};

const Problems = () => {
    const [problems, setProblems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTag, setActiveTag] = useState('TẤT CẢ');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProblems = async () => {
            try {
                const res = await api.get('/problems/');
                setProblems(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch problems", err);
                setLoading(false);
            }
        };
        fetchProblems();
    }, []);

    const filteredProblems = problems.filter(p => {
        const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
        const mockData = getMockProblemData(p.id);
        const matchTag = activeTag === 'TẤT CẢ' || mockData.tags.includes(activeTag);
        return matchSearch && matchTag;
    });

    return (
        <div className="home-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f4f7f6' }}>
            <Navbar />
            
            <main style={{ flex: 1, display: 'flex', padding: '30px', maxWidth: '1400px', margin: '0 auto', width: '100%', gap: '30px', alignItems: 'flex-start' }}>
                
                {/* Left Sidebar */}
                <aside style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Navigation Block */}
                    <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <div style={{ padding: '14px 20px', backgroundColor: 'var(--bc-orange)', color: 'white', borderRadius: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', marginBottom: '8px', boxShadow: '0 4px 10px rgba(239, 108, 0, 0.2)' }}>
                            <span style={{ fontSize: '18px' }}>📚</span> Kho bài tập
                        </div>
                        <Link to="/submissions" style={{ padding: '14px 20px', color: '#64748b', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: 600 }} onMouseEnter={e => {e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#334155'}} onMouseLeave={e => {e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#64748b'}}>
                            <span style={{ fontSize: '18px' }}>📋</span> Bảng nộp
                        </Link>
                        <Link to="/rank" style={{ padding: '14px 20px', color: '#64748b', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: 600 }} onMouseEnter={e => {e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#334155'}} onMouseLeave={e => {e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#64748b'}}>
                            <span style={{ fontSize: '18px' }}>🏆</span> Bảng xếp hạng
                        </Link>
                        
                        <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '16px 0' }}></div>
                        
                        <button style={{ backgroundColor: 'var(--bc-blue-tint)', color: 'var(--bc-blue)', border: 'none', width: '100%', padding: '14px', borderRadius: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s' }}>
                            <span>➕</span> Đóng góp bài tập
                        </button>
                    </div>

                    {/* Filter / Tags Block */}
                    <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px 20px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <h3 style={{ fontSize: '14px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>🏷️</span> BỘ LỌC TÌM KIẾM
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {MOCK_TAGS.map(tag => (
                                <div 
                                    key={tag}
                                    onClick={() => setActiveTag(tag)}
                                    style={{
                                        padding: '8px 14px', fontSize: '13px', fontWeight: tag === activeTag ? 'bold' : '600',
                                        backgroundColor: tag === activeTag ? 'var(--bc-blue)' : '#f1f5f9',
                                        color: tag === activeTag ? 'white' : '#64748b',
                                        borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s',
                                        boxShadow: tag === activeTag ? '0 4px 8px rgba(59, 130, 246, 0.3)' : 'none'
                                    }}
                                >
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
                    
                    {/* Top Search Bar */}
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '20px', top: '16px', color: '#94a3b8', fontSize: '18px' }}>🔍</span>
                            <input 
                                type="text" 
                                placeholder="Tìm theo mã bài (ví dụ: 1001) hoặc tên bài tập..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ width: '100%', padding: '16px 20px 16px 52px', borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: 'white', outline: 'none', fontSize: '15px', color: '#334155', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', transition: 'border-color 0.2s' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--bc-orange)'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>
                        <button style={{ backgroundColor: 'var(--bc-orange)', color: 'white', border: 'none', padding: '0 28px', borderRadius: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(239, 108, 0, 0.2)' }}>
                            <span>⚙️</span> Lọc kết quả
                        </button>
                    </div>

                    {/* Problem List (Redesigned as List Cards) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8', fontSize: '1.2rem', backgroundColor: 'white', borderRadius: '16px' }}>Đang tải dữ liệu...</div>
                        ) : filteredProblems.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8', fontSize: '1.2rem', backgroundColor: 'white', borderRadius: '16px' }}>Không tìm thấy bài tập nào phù hợp.</div>
                        ) : (
                            filteredProblems.map(problem => {
                                const mock = getMockProblemData(problem.id);
                                const displayId = `P${problem.id.toString().padStart(4, '0')}`;
                                
                                const author = problem.creator ? {
                                    name: problem.creator.username,
                                    role: problem.creator.role === 'admin' ? 'ADMIN' : 'HỌC VIÊN',
                                    avatar: problem.creator.avatar_url 
                                        ? <img src={problem.creator.avatar_url} alt="Avatar" style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} /> 
                                        : '👤'
                                } : {
                                    name: 'Hệ thống ITACEDA',
                                    role: 'ADMIN',
                                    avatar: '💻'
                                };

                                return (
                                    <Link 
                                        key={problem.id}
                                        to={`/problem/${problem.id}`}
                                        style={{ 
                                            backgroundColor: 'white', borderRadius: '16px', padding: '24px', 
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9',
                                            cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '20px',
                                            textDecoration: 'none', color: 'inherit'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.06)';
                                            e.currentTarget.style.borderColor = 'var(--bc-blue-tint)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.03)';
                                            e.currentTarget.style.borderColor = '#f1f5f9';
                                        }}
                                    >
                                        {/* ID Badge */}
                                        <div style={{ backgroundColor: '#f1f5f9', color: '#64748b', padding: '10px 16px', borderRadius: '12px', fontSize: '15px', fontWeight: 'bold', minWidth: '80px', textAlign: 'center' }}>
                                            {displayId}
                                        </div>

                                        {/* Main Info */}
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>
                                                {problem.title}
                                            </h3>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                <span style={{ 
                                                    backgroundColor: 
                                                        problem.difficulty === 'Rất Dễ' ? '#dcfce7' :
                                                        problem.difficulty === 'Dễ' ? '#bbf7d0' :
                                                        problem.difficulty === 'Trung Bình' ? '#fef08a' :
                                                        problem.difficulty === 'Khó' ? '#fed7aa' :
                                                        problem.difficulty === 'Rất Khó' ? '#fecaca' : '#f1f5f9',
                                                    color: 
                                                        problem.difficulty === 'Rất Dễ' ? '#166534' :
                                                        problem.difficulty === 'Dễ' ? '#15803d' :
                                                        problem.difficulty === 'Trung Bình' ? '#854d0e' :
                                                        problem.difficulty === 'Khó' ? '#c2410c' :
                                                        problem.difficulty === 'Rất Khó' ? '#b91c1c' : '#475569',
                                                    padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold',
                                                    border: '1px solid currentColor'
                                                }}>
                                                    {problem.difficulty || 'Trung Bình'}
                                                </span>
                                                {mock.tags.map(tag => (
                                                    <span key={tag} style={{ backgroundColor: 'var(--bc-blue-tint)', color: 'var(--bc-blue-700)', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold' }}>
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Author */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '200px' }}>
                                            <div style={{ fontSize: '24px', backgroundColor: '#f1f5f9', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                                {author.avatar}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 'bold', fontSize: '13px', color: '#334155' }}>{author.name}</div>
                                                <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase' }}>{author.role}</div>
                                            </div>
                                        </div>

                                        {/* Stats */}
                                        <div style={{ width: '120px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                            <div style={{ fontWeight: 'bold', fontSize: '13px', color: mock.stats.colorClass, marginBottom: '6px' }}>
                                                {mock.stats.solved} / {mock.stats.total}
                                            </div>
                                            <div style={{ width: '100%', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                                                <div style={{ width: `${mock.stats.percent}%`, height: '100%', backgroundColor: mock.stats.colorClass, borderRadius: '3px' }}></div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Problems;
