import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
    Code2,
    Terminal,
    Trophy,
    CheckCircle2,
    Play,
    ArrowRight,
    Cpu,
    SplitSquareVertical,
    Activity,
    Layers,
    RotateCcw
} from 'lucide-react';
import '../styles/home.css';
import '../styles/home-modern.css';

const O = '#FF6B00';
const OL = '#FFF4EB';
const DARK = '#0F172A';

// Authentic algorithm judge mockup
function CodeMockup() {
    const lines = [
        { n: 1, code: <><span style={{ color: '#94A3B8' }}># P102 — Tìm cặp số có tổng bằng Target (Two Sum)</span></> },
        { n: 2, code: <><span style={{ color: '#C084FC' }}>def</span> <span style={{ color: '#67E8F9' }}>two_sum</span><span style={{ color: '#CBD5E1' }}>(nums: list[int], target: int) -&gt; list[int]:</span></> },
        { n: 3, code: <><span style={{ color: '#CBD5E1' }}>    seen = {'{}'}</span></> },
        { n: 4, code: <><span style={{ color: '#C084FC' }}>    for</span> <span style={{ color: '#CBD5E1' }}>i, val </span><span style={{ color: '#C084FC' }}>in</span> <span style={{ color: '#67E8F9' }}>enumerate</span><span style={{ color: '#CBD5E1' }}>(nums):</span></> },
        { n: 5, code: <><span style={{ color: '#CBD5E1' }}>        diff = target - val</span></> },
        { n: 6, code: <><span style={{ color: '#C084FC' }}>        if</span> <span style={{ color: '#CBD5E1' }}>diff </span><span style={{ color: '#C084FC' }}>in</span> <span style={{ color: '#CBD5E1' }}>seen:</span></> },
        { n: 7, code: <><span style={{ color: '#C084FC' }}>            return</span> <span style={{ color: '#CBD5E1' }}>[seen[diff], i]</span></> },
        { n: 8, code: <><span style={{ color: '#CBD5E1' }}>        seen[val] = i</span></> },
        { n: 9, code: <><span style={{ color: '#C084FC' }}>    return</span> <span style={{ color: '#CBD5E1' }}>[]</span></> },
    ];
    const [running, setRunning] = useState(false);
    const [done, setDone] = useState(true);

    const run = () => {
        setRunning(true);
        setDone(false);
        setTimeout(() => {
            setRunning(false);
            setDone(true);
        }, 550);
    };

    return (
        <div style={{ background: '#0B132B', borderRadius: 14, border: '1px solid #334155', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.45)' }}>
            {/* Titlebar */}
            <div style={{ padding: '10px 16px', background: '#1E293B', borderBottom: '1px solid #334155', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444', display: 'inline-block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B', display: 'inline-block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 12, color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace" }}>solution.py</span>
                <span style={{ padding: '2px 8px', borderRadius: 4, background: 'rgba(255,107,0,0.15)', color: O, fontSize: 11, fontWeight: 700 }}>Python 3.11</span>
            </div>
            {/* Code lines */}
            <div style={{ padding: '14px 0', fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: 13, lineHeight: 1.75 }}>
                {lines.map(l => (
                    <div key={l.n} style={{ display: 'flex', paddingLeft: 0 }}>
                        <span style={{ width: 36, textAlign: 'right', paddingRight: 14, color: '#475569', userSelect: 'none', fontSize: 12 }}>{l.n}</span>
                        <span style={{ color: '#CBD5E1' }}>{l.code}</span>
                    </div>
                ))}
            </div>
            {/* Action Bar */}
            <div style={{ padding: '10px 16px', background: '#1E293B', borderTop: '1px solid #334155', display: 'flex', gap: 10, alignItems: 'center' }}>
                <button
                    onClick={run}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 14px',
                        borderRadius: 6,
                        border: 'none',
                        background: O,
                        color: '#fff',
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'background 0.15s ease',
                    }}
                >
                    <Play size={13} fill="#fff" />
                    {running ? 'Đang chấm...' : 'Chạy thử testcase'}
                </button>
                <button
                    onClick={() => { setDone(false); setRunning(false); }}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '6px 10px',
                        borderRadius: 6,
                        border: '1px solid #334155',
                        background: 'transparent',
                        color: '#94A3B8',
                        fontSize: 12,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                    }}
                >
                    <RotateCcw size={12} />
                    Đặt lại
                </button>
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 11, color: '#64748B', fontFamily: "'JetBrains Mono', monospace" }}>Test 1/1: nums=[2,7,11,15], target=9</span>
            </div>
            {/* Diagnostic Console */}
            <div style={{ padding: '12px 16px', background: '#050B14', borderTop: '1px solid #1E293B', minHeight: 64, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 10, color: '#64748B', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Kết quả thực thi (Judge Verdict)</span>
                    {done && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0', padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700 }}>
                            <CheckCircle2 size={12} /> Accepted (AC)
                        </span>
                    )}
                </div>
                {done && (
                    <div style={{ display: 'flex', gap: 18, color: '#94A3B8', fontSize: 12, marginTop: 4 }}>
                        <div>Đầu ra: <span style={{ color: '#F1F5F9' }}>[0, 1]</span></div>
                        <div>Thời gian: <span style={{ color: '#22C55E' }}>14 ms</span></div>
                        <div>Bộ nhớ: <span style={{ color: '#38BDF8' }}>2.4 MB</span></div>
                    </div>
                )}
                {running && <div style={{ color: '#F59E0B' }}>Đang nộp mã vào máy chấm...</div>}
                {!done && !running && <div style={{ color: '#475569' }}>Nhấn &quot;Chạy thử testcase&quot; để biên dịch và đánh giá thuật toán.</div>}
            </div>
        </div>
    );
}

// Authentic platform highlights
const HIGHLIGHTS = [
    { value: '< 0.1s', label: 'Tốc độ chấm mã tức thì' },
    { value: 'LaTeX / KaTeX', label: 'Công thức toán chuẩn mực' },
    { value: 'Monaco + Excalidraw', label: 'IDE & Bảng vẽ nháp' },
    { value: 'ICPC / Rating', label: 'Đấu trường kỳ thi trực tiếp' },
];

// Asymmetric Capability Architecture
const ARCH_FEATURES = [
    {
        icon: SplitSquareVertical,
        tag: 'WORKSPACE TẬP TRUNG',
        title: 'Môi trường giải thuật đồng bộ',
        desc: 'Không gian làm việc chia đôi tối ưu: một bên hiển thị đề bài với công thức toán KaTeX chi tiết, một bên tích hợp Monaco Editor cùng bảng vẽ nháp Excalidraw giúp trực quan hóa thuật toán và cấu trúc dữ liệu.'
    },
    {
        icon: Terminal,
        tag: 'AUTOMATED JUDGE',
        title: 'Máy chấm tự động & Chẩn đoán đa chiều',
        desc: 'Thực thi mã an toàn, đánh giá từng testcase độc lập với diff kết quả trực quan. Báo cáo chính xác thời gian chạy (ms), bộ nhớ sử dụng (KB) và các phán quyết kỹ thuật Accepted, WA, TLE, MLE, RTE.'
    },
    {
        icon: Trophy,
        tag: 'COMPETITIVE ARENA',
        title: 'Kỳ thi thuật toán & Bảng xếp hạng',
        desc: 'Tham gia các kỳ thi lập trình trực tuyến có giới hạn thời gian, trải nghiệm cơ chế đóng băng bảng điểm (freeze scoreboard) ở những phút quyết định và tích lũy điểm rating theo chuẩn quốc tế.'
    }
];

const Home = () => {
    const [typedIdx, setTypedIdx] = useState(0);
    const languages = ['Python', 'C++', 'Java', 'JavaScript'];

    useEffect(() => {
        const t = setInterval(() => setTypedIdx(i => (i + 1) % languages.length), 2400);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="home-modern-container">
            <Navbar />

            <main>
                {/* ── HERO SECTION ────────────────────────── */}
                <section style={{ background: DARK, padding: '64px 24px 72px', borderBottom: '1px solid #1E293B' }}>
                    <div
                        style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 48, alignItems: 'center' }}
                        className="hero-grid"
                    >
                        <div>
                            {/* Platform Tag */}
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,107,0,0.12)', border: '1px solid rgba(255,107,0,0.25)', borderRadius: 6, padding: '4px 10px', marginBottom: 18 }}>
                                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
                                <span style={{ fontSize: 12, fontWeight: 700, color: O, letterSpacing: '0.04em' }}>IT-ACEDA ONLINE JUDGE</span>
                            </div>

                            {/* Large Heading */}
                            <h1 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 800, color: '#F1F5F9', lineHeight: 1.2, margin: '0 0 16px', letterSpacing: '-0.02em' }}>
                                Luyện tập thuật toán.<br />
                                Viết mã chuẩn mực.<br />
                                <span style={{ color: O }}>Chấm điểm tự động</span> theo thời gian thực.
                            </h1>

                            {/* Technical Subheading */}
                            <p style={{ fontSize: 15, color: '#94A3B8', margin: '0 0 28px', lineHeight: 1.65, maxWidth: 540 }}>
                                Nền tảng lập trình thi đấu dành cho học sinh, sinh viên và lập trình viên. Hỗ trợ đầy đủ{' '}
                                <span style={{ color: '#F1F5F9', fontWeight: 600 }}>{languages[typedIdx]}</span>,
                                {' '}tích hợp công thức toán học KaTeX và không gian giải thuật trực quan.
                            </p>

                            {/* Action Buttons */}
                            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                                <Link
                                    to="/problems"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 8,
                                        padding: '11px 22px',
                                        borderRadius: 6,
                                        background: O,
                                        color: '#fff',
                                        fontSize: 14,
                                        fontWeight: 700,
                                        textDecoration: 'none',
                                        boxShadow: '0 4px 14px rgba(255,107,0,0.35)',
                                        transition: 'background 0.15s ease, transform 0.15s ease'
                                    }}
                                >
                                    Khám phá kho bài tập
                                    <ArrowRight size={15} />
                                </Link>
                                <Link
                                    to="/contests"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 8,
                                        padding: '11px 20px',
                                        borderRadius: 6,
                                        border: '1px solid #334155',
                                        background: '#1E293B',
                                        color: '#CBD5E1',
                                        fontSize: 14,
                                        fontWeight: 600,
                                        textDecoration: 'none',
                                        transition: 'all 0.15s ease'
                                    }}
                                >
                                    <Trophy size={15} color={O} />
                                    Lịch thi đấu thuật toán
                                </Link>
                            </div>

                            {/* Technical Highlights Bar */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 16, marginTop: 36, paddingTop: 24, borderTop: '1px solid #1E293B' }}>
                                {HIGHLIGHTS.map(h => (
                                    <div key={h.label}>
                                        <div style={{ fontSize: 16, fontWeight: 800, color: '#F1F5F9', fontFamily: "'JetBrains Mono', monospace" }}>{h.value}</div>
                                        <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>{h.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Interactive IDE Mockup (Hidden on mobile) */}
                        <div className="hidden-mobile">
                            <CodeMockup />
                        </div>
                    </div>
                </section>

                {/* ── ARCHITECTURAL CAPABILITIES ────────────────── */}
                <section style={{ padding: '64px 24px', background: '#FFFFFF' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                        <div style={{ marginBottom: 36, maxWidth: 600 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: O, letterSpacing: '0.04em', marginBottom: 6 }}>NĂNG LỰC HỆ THỐNG</div>
                            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', margin: '0 0 10px', letterSpacing: '-0.02em' }}>
                                Thiết kế phục vụ chiều sâu giải thuật
                            </h2>
                            <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>
                                Không dừng lại ở việc đọc đề và nộp bài, IT-ACEDA cung cấp các công cụ chuyên dụng để lập trình viên phân tích và hiện thực hóa thuật toán mạch lạc nhất.
                            </p>
                        </div>
                        <div
                            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}
                            className="features-grid"
                        >
                            {ARCH_FEATURES.map(f => {
                                const IconComponent = f.icon;
                                return (
                                    <div
                                        key={f.title}
                                        style={{
                                            background: '#F8FAFC',
                                            borderRadius: 12,
                                            border: '1.5px solid #E2E8F0',
                                            padding: '28px 24px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 14,
                                            transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = '#FFF4EB';
                                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = '#E2E8F0';
                                            e.currentTarget.style.boxShadow = 'none';
                                            e.currentTarget.style.transform = 'none';
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 44,
                                                height: 44,
                                                borderRadius: 8,
                                                background: OL,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: O,
                                            }}
                                        >
                                            <IconComponent size={22} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 11, fontWeight: 700, color: O, letterSpacing: '0.04em', marginBottom: 4 }}>
                                                {f.tag}
                                            </div>
                                            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: '0 0 8px' }}>
                                                {f.title}
                                            </h3>
                                            <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>
                                                {f.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ── TECHNICAL CTA SECTION ───────────────────────── */}
                <section style={{ background: DARK, padding: '64px 24px', borderTop: '1px solid #1E293B' }}>
                    <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', padding: 12, borderRadius: 10, background: 'rgba(255,107,0,0.1)', color: O, marginBottom: 16 }}>
                            <Code2 size={28} />
                        </div>
                        <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 32px)', fontWeight: 800, color: '#F1F5F9', margin: '0 0 14px', letterSpacing: '-0.02em' }}>
                            Sẵn sàng nâng tầm tư duy giải thuật?
                        </h2>
                        <p style={{ fontSize: 15, color: '#94A3B8', margin: '0 0 28px', lineHeight: 1.65 }}>
                            Luyện tập mỗi ngày, làm chủ các cấu trúc dữ liệu phức tạp và nâng cao thứ hạng của bạn trong các kỳ thi lập trình thi đấu.
                        </p>
                        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link
                                to="/problems"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    padding: '11px 24px',
                                    borderRadius: 6,
                                    border: 'none',
                                    background: O,
                                    color: '#fff',
                                    fontSize: 14,
                                    fontWeight: 700,
                                    textDecoration: 'none',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 14px rgba(255,107,0,0.35)',
                                    transition: 'background 0.15s ease'
                                }}
                            >
                                Bắt đầu làm bài ngay
                                <ArrowRight size={15} />
                            </Link>
                            <Link
                                to="/rank"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    padding: '11px 22px',
                                    borderRadius: 6,
                                    border: '1px solid #334155',
                                    background: '#1E293B',
                                    color: '#CBD5E1',
                                    fontSize: 14,
                                    fontWeight: 600,
                                    textDecoration: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.15s ease'
                                }}
                            >
                                <Trophy size={15} color="#94A3B8" />
                                Xem Bảng xếp hạng
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Home;
