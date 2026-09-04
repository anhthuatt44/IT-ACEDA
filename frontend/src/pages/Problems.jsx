import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Loader2, SearchX, Search, ArrowRight } from 'lucide-react';
import '../styles/home.css';

const PRIMARY_ORANGE = '#FF6B00';

const MOCK_TAGS = ['TẤT CẢ', 'Toán học', 'Tham lam', 'Đồ thị', 'Quy hoạch động', 'Cây phân đoạn', 'Sắp xếp', 'Tìm kiếm', 'Cấu trúc dữ liệu', 'Chuỗi'];

const getMockProblemData = (id) => {
    const tagsList = [
        ['Toán học'], ['Tham lam', 'Cấu trúc dữ liệu'], ['Đồ thị', 'Tìm kiếm'], 
        ['Quy hoạch động'], ['Chuỗi', 'Toán học'], ['Cây phân đoạn', 'Mảng'],
        ['Sắp xếp', 'Tìm kiếm']
    ];
    
    const tags = tagsList[id % tagsList.length];
    
    // Generate some mock stats
    const total = 10 + (id * 7) % 150;
    const solved = Math.floor(total * ((id % 10 + 1) / 11));
    const percent = total > 0 ? Math.round((solved / total) * 100) : 0;
    
    let colorClass = '#22C55E';
    if (percent < 30) colorClass = '#EF4444';
    else if (percent < 60) colorClass = '#F59E0B';

    return { tags, stats: { total, solved, percent, colorClass } };
};

const getDifficultyBadge = (difficulty) => {
    const diff = difficulty || 'Trung Bình';
    switch (diff) {
        case 'Easy':
        case 'Rất Dễ':
        case 'Dễ':
            return { label: diff, color: '#22C55E', bg: '#F0FDF4' };
        case 'Medium':
        case 'Trung Bình':
            return { label: diff, color: '#F59E0B', bg: '#FFFBEB' };
        case 'Khó':
            return { label: diff, color: '#FF6B00', bg: '#FFF4EB' };
        case 'Hard':
        case 'Rất Khó':
            return { label: diff, color: '#EF4444', bg: '#FEF2F2' };
        default:
            return { label: diff, color: '#6B7280', bg: '#F3F4F6' };
    }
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
        const titleMatch = (p.title || '').toLowerCase().includes(searchTerm.toLowerCase());
        const idMatch = (p.id ? `p${p.id}` : '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchSearch = titleMatch || idMatch;
        const mockData = getMockProblemData(p.id);
        const matchTag = activeTag === 'TẤT CẢ' || mockData.tags.includes(activeTag);
        return matchSearch && matchTag;
    });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F8FAFC', fontFamily: "'Inter', system-ui, sans-serif" }}>
            <Navbar />
            
            <main style={{ flex: 1, width: '100%', maxWidth: 1100, margin: '0 auto', padding: '36px 20px 60px', boxSizing: 'border-box' }}>
                {/* Header */}
                <div style={{ marginBottom: 28 }}>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: '#111827', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
                        Kho bài tập thuật toán
                    </h1>
                    <p style={{ fontSize: 14, color: '#475569', margin: 0, lineHeight: 1.5 }}>
                        Luyện tập tư duy lập trình và giải thuật với hệ thống chấm mã tự động tức thì.
                    </p>
                </div>

                {/* Filter Bar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                        {/* Search Input */}
                        <div style={{ position: 'relative', flex: '1 1 280px' }}>
                            <Search 
                                size={16} 
                                color="#9CA3AF" 
                                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} 
                                aria-hidden="true"
                            />
                            <input 
                                type="text"
                                aria-label="Tìm kiếm theo tên bài hoặc mã bài"
                                placeholder="Tìm kiếm theo tên bài hoặc mã bài..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '10px 14px 10px 38px',
                                    borderRadius: 8,
                                    border: '1.5px solid #E2E8F0',
                                    backgroundColor: '#FFFFFF',
                                    fontSize: 13,
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                    color: '#111827',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    fontFamily: 'inherit'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = PRIMARY_ORANGE;
                                    e.target.style.boxShadow = '0 0 0 3px rgba(255,107,0,0.12)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#E2E8F0';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>
                    </div>

                    {/* Tag Filter Pills */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                        {MOCK_TAGS.map(tag => {
                            const isActive = activeTag === tag;
                            return (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => setActiveTag(tag)}
                                    style={{
                                        padding: '6px 14px',
                                        borderRadius: 99,
                                        border: isActive ? '1.5px solid #FF6B00' : '1.5px solid #E2E8F0',
                                        backgroundColor: isActive ? '#FFF4EB' : '#FFFFFF',
                                        color: isActive ? '#EA580C' : '#475569',
                                        fontSize: 13,
                                        fontWeight: isActive ? 700 : 500,
                                        cursor: 'pointer',
                                        transition: 'all 0.15s ease',
                                        outline: 'none',
                                        whiteSpace: 'nowrap'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isActive) e.currentTarget.style.backgroundColor = '#F8FAFC';
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive) e.currentTarget.style.backgroundColor = '#FFFFFF';
                                    }}
                                >
                                    {tag}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Problem Table Card */}
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1.5px solid #E2E8F0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1.5px solid #E2E8F0' }}>
                                    <th style={{ padding: '14px 18px', fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>Bài tập</th>
                                    <th style={{ padding: '14px 18px', fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>Độ khó</th>
                                    <th style={{ padding: '14px 18px', fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>Tags</th>
                                    <th style={{ padding: '14px 18px', fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>Tỉ lệ AC</th>
                                    <th style={{ padding: '14px 18px', fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap', textAlign: 'right' }}>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: 'center', padding: '60px 20px', color: '#64748B', fontSize: 14 }}>
                                            <Loader2 size={24} color="#FF6B00" style={{ margin: '0 auto 8px', animation: 'spin 1s linear infinite' }} />
                                            Đang tải danh sách bài tập...
                                        </td>
                                    </tr>
                                ) : filteredProblems.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: 'center', padding: '60px 20px', color: '#64748B', fontSize: 14 }}>
                                            <SearchX size={24} color="#94A3B8" style={{ margin: '0 auto 8px' }} />
                                            Không tìm thấy bài tập nào phù hợp.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredProblems.map(problem => {
                                        const mock = getMockProblemData(problem.id);
                                        const diffBadge = getDifficultyBadge(problem.difficulty);
                                        const displayId = `P${problem.id.toString().padStart(4, '0')}`;
                                        const descText = problem.description || problem.desc || 'Thực hành giải bài tập lập trình cơ bản và nâng cao...';
                                        const truncatedDesc = descText.length > 70 ? `${descText.slice(0, 70)}...` : descText;

                                        return (
                                            <tr 
                                                key={problem.id}
                                                style={{ borderBottom: '1px solid #F3F4F6', transition: 'background 0.15s ease' }}
                                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                            >
                                                {/* Problem title & info */}
                                                <td style={{ padding: '14px 18px' }}>
                                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                                                        <span style={{ fontSize: 12, fontWeight: 700, color: '#64748B', fontFamily: "'JetBrains Mono', monospace" }}>
                                                            {displayId}
                                                        </span>
                                                        <Link 
                                                            to={`/problem/${problem.id}`}
                                                            style={{ fontSize: 14, fontWeight: 700, color: '#111827', textDecoration: 'none', transition: 'color 0.15s' }}
                                                            onMouseEnter={(e) => e.currentTarget.style.color = PRIMARY_ORANGE}
                                                            onMouseLeave={(e) => e.currentTarget.style.color = '#111827'}
                                                        >
                                                            {problem.title}
                                                        </Link>
                                                    </div>
                                                    <div style={{ fontSize: 12, color: '#475569', marginTop: 3 }}>
                                                        {truncatedDesc}
                                                    </div>
                                                </td>

                                                {/* Difficulty badge */}
                                                <td style={{ padding: '14px 18px', whiteSpace: 'nowrap' }}>
                                                    <span style={{
                                                        fontSize: 12,
                                                        fontWeight: 700,
                                                        color: diffBadge.color,
                                                        backgroundColor: diffBadge.bg,
                                                        padding: '3px 10px',
                                                        borderRadius: 6,
                                                        display: 'inline-block',
                                                        border: `1px solid ${diffBadge.color}30`
                                                    }}>
                                                        {diffBadge.label}
                                                    </span>
                                                </td>

                                                {/* Tags */}
                                                <td style={{ padding: '14px 18px' }}>
                                                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                                        {mock.tags.map(t => (
                                                            <span 
                                                                key={t}
                                                                style={{
                                                                    fontSize: 11,
                                                                    fontWeight: 600,
                                                                    color: '#475569',
                                                                    backgroundColor: '#F1F5F9',
                                                                    padding: '2px 8px',
                                                                    borderRadius: 4,
                                                                    whiteSpace: 'nowrap'
                                                                }}
                                                            >
                                                                {t}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>

                                                {/* Stats */}
                                                <td style={{ padding: '14px 18px', whiteSpace: 'nowrap' }}>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 110 }}>
                                                        <div style={{ fontSize: 12, fontWeight: 700, color: mock.stats.colorClass }}>
                                                            {mock.stats.solved} / {mock.stats.total} <span style={{ fontSize: 11, color: '#64748B', fontWeight: 500 }}>({mock.stats.percent}%)</span>
                                                        </div>
                                                        <div 
                                                            role="progressbar"
                                                            aria-valuenow={mock.stats.percent}
                                                            aria-valuemin={0}
                                                            aria-valuemax={100}
                                                            style={{ width: '100%', height: 5, backgroundColor: '#E2E8F0', borderRadius: 99, overflow: 'hidden' }}
                                                        >
                                                            <div style={{ width: `${mock.stats.percent}%`, height: '100%', backgroundColor: mock.stats.colorClass, borderRadius: 99 }} />
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Action Button */}
                                                <td style={{ padding: '14px 18px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                    <button
                                                        type="button"
                                                        aria-label={`Làm bài: ${problem.title}`}
                                                        onClick={() => navigate(`/problem/${problem.id}`)}
                                                        style={{
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: 5,
                                                            padding: '6px 14px',
                                                            borderRadius: 6,
                                                            border: 'none',
                                                            backgroundColor: PRIMARY_ORANGE,
                                                            color: '#FFFFFF',
                                                            fontSize: 12,
                                                            fontWeight: 700,
                                                            cursor: 'pointer',
                                                            transition: 'background 0.15s ease',
                                                            outline: 'none'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.backgroundColor = '#EA580C';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.backgroundColor = PRIMARY_ORANGE;
                                                        }}
                                                    >
                                                        Làm bài
                                                        <ArrowRight size={12} />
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
            </main>
            
            <Footer />
        </div>
    );
};

export default Problems;
