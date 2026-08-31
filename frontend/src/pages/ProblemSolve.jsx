import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Menu, X, Search, LayoutTemplate } from 'lucide-react';
import { Layout, Model } from 'flexlayout-react';
import { api, getUser } from '../utils/auth';
import ProblemDescription from '../components/ProblemDescription';
import CodeEditor from '../components/CodeEditor';
import TestCasePanel from '../components/TestCasePanel';
import DrawNote from '../components/DrawNote';
import { DEFAULT_LAYOUT } from '../config/layoutModel';
import '../styles/flexlayout-custom.css';
import '../styles/problem-solve.css';

// ─── VERSIONED key — đổi version khi DEFAULT_LAYOUT thay đổi để buộc reset ──
// Mỗi khi thay đổi cấu trúc DEFAULT_LAYOUT, tăng số version lên (v2, v3, ...)
// để localStorage cũ bị bỏ qua hoàn toàn.
const LS_LAYOUT_KEY = 'ps_dock_layout_v4';

// ─── Các component ID bắt buộc phải có trong model ──────────────────────────
const REQUIRED_COMPONENTS = ['description', 'note', 'editor', 'testcase'];

// ─── Validate model có đủ 4 component không ─────────────────────────────────
const validateModel = (modelJson) => {
  try {
    // Thu thập tất cả component ID từ model JSON (đệ quy qua children)
    const found = new Set();
    const walk = (node) => {
      if (!node) return;
      if (node.component) found.add(node.component);
      if (node.children) node.children.forEach(walk);
    };
    walk(modelJson.layout);
    // Kiểm tra tất cả required component đều có mặt
    return REQUIRED_COMPONENTS.every(c => found.has(c));
  } catch (_) {
    return false;
  }
};

// ─── Load model: từ localStorage nếu có VÀ hợp lệ, fallback về default ──────
const loadModel = () => {
  try {
    const saved = localStorage.getItem(LS_LAYOUT_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (validateModel(parsed)) {
        return Model.fromJson(parsed);
      } else {
        // Model cũ không hợp lệ → xóa và dùng default
        localStorage.removeItem(LS_LAYOUT_KEY);
        console.warn('[ProblemSolve] Saved layout invalid/incomplete, reset to default.');
      }
    }
  } catch (e) {
    console.warn('[ProblemSolve] Failed to load saved layout:', e);
    localStorage.removeItem(LS_LAYOUT_KEY);
  }
  return Model.fromJson(DEFAULT_LAYOUT);
};

// ─── Error Boundary để bắt crash của từng tab component ────────────────────
class TabErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', height: '100%', gap: '12px',
          color: '#ef4444', padding: '24px', textAlign: 'center',
        }}>
          <div style={{ fontSize: '32px' }}>⚠️</div>
          <div style={{ fontWeight: '600', fontSize: '14px' }}>
            Tab "{this.props.label}" gặp lỗi
          </div>
          <code style={{
            fontSize: '11px', color: '#94a3b8', background: '#f8fafc',
            padding: '8px 12px', borderRadius: '6px', maxWidth: '100%',
            overflow: 'auto', whiteSpace: 'pre-wrap', textAlign: 'left',
          }}>
            {this.state.error?.message}
          </code>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{ padding: '6px 16px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}
          >
            Thử lại
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Hook lấy kích thước cửa sổ ─────────────────────────────────────────────
const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
};

const ProblemSolve = () => {
  const { id } = useParams();
  const currentProblemId = parseInt(id, 10) || 0;
  const navigate = useNavigate();
  const windowWidth = useWindowWidth();
  const isMobile = windowWidth < 768;

  const [problem, setProblem]                 = useState(null);
  const [code, setCode]                       = useState('# Viết code của bạn ở đây\n');
  const [language, setLanguage]               = useState('python');
  const [results, setResults]                 = useState([]);
  const [customTestCases, setCustomTestCases] = useState([]);
  const [isSubmitting, setIsSubmitting]       = useState(false);
  const [problems, setProblems]               = useState([]);
  const [modalOpen, setModalOpen]             = useState(false);
  const [submitStatus, setSubmitStatus]       = useState('success');
  const [overallStatus, setOverallStatus]     = useState('');
  const [isSidebarOpen, setIsSidebarOpen]     = useState(false);
  const [sidebarSearchTerm, setSidebarSearchTerm] = useState('');

  const [model] = useState(() => loadModel());
  const editorRef = useRef(null);

  // ─── Fetch data ──────────────────────────────────────────────────────────────
  useEffect(() => {
    api.get('/problems')
      .then(res => setProblems(res.data.sort((a, b) => a.id - b.id)))
      .catch(err => console.error('Failed to fetch problems', err));
  }, []);

  useEffect(() => {
    api.get(`/problems/${id}`)
      .then(res => {
        setProblem(res.data);
        setCode(language === 'python' ? '# Viết code của bạn ở đây\n' : '// Viết code của bạn ở đây\n');
        setResults([]);
        setModalOpen(false);
      })
      .catch(err => {
        console.error(err);
        alert('Problem not found');
        navigate('/problems');
      });
  }, [id, navigate]);

  // ─── Run / Submit ─────────────────────────────────────────────────────────────
  const handleRunCode = (isSubmit = false) => {
    if (!problem) return;
    const user = getUser();
    if (!user) { alert('Bạn cần đăng nhập để nộp bài.'); navigate('/login'); return; }
    setIsSubmitting(true);
    setResults([]);
    api.post(`/problems/${problem.id}/submit`, { language, source_code: code, custom_testcases: customTestCases })
      .then(res => {
        setResults(res.data.results);
        if (isSubmit) {
          setOverallStatus(res.data.status);
          setSubmitStatus(res.data.status === 'Accepted' ? 'success' : 'failed');
          setModalOpen(true);
        }
      })
      .catch(err => {
        if (err.response?.status === 401) return;
        alert(err.response?.data?.msg || 'Có lỗi xảy ra khi chấm bài');
      })
      .finally(() => setIsSubmitting(false));
  };

  // ─── Persist layout + Monaco resize ─────────────────────────────────────────
  const handleModelChange = useCallback((updatedModel) => {
    try {
      localStorage.setItem(LS_LAYOUT_KEY, JSON.stringify(updatedModel.toJson()));
    } catch (_) {}
    if (editorRef.current) requestAnimationFrame(() => editorRef.current.layout());
  }, []);

  // ─── Reset layout ─────────────────────────────────────────────────────────────
  const handleResetLayout = useCallback(() => {
    // Xóa tất cả các version key cũ
    ['ps_dock_layout', 'ps_dock_layout_v2', 'ps_dock_layout_v3', 'ps_dock_layout_v4'].forEach(k =>
      localStorage.removeItem(k)
    );
    window.location.reload();
  }, []);

  // ─────────────────────────────────────────────────────────────────────────────
  // FACTORY FUNCTION
  // flexlayout tự đặt tab content area: position:absolute; overflow:hidden.
  // Mỗi component chỉ cần fill width/height 100%.
  // ─────────────────────────────────────────────────────────────────────────────
  const factory = useCallback((node) => {
    const component = node.getComponent();

    // ── Mô tả đề bài ──────────────────────────────────────────────────────────
    if (component === 'description') {
      return (
        <TabErrorBoundary label="Mô tả">
          <ProblemDescription problem={problem} />
        </TabErrorBoundary>
      );
    }

    // ── Bảng vẽ Note (Excalidraw) ─────────────────────────────────────────────
    if (component === 'note') {
      return (
        <TabErrorBoundary label="Note">
          <DrawNote key={currentProblemId} problemId={currentProblemId} theme="light" />
        </TabErrorBoundary>
      );
    }

    // ── Code Editor (Monaco) ──────────────────────────────────────────────────
    if (component === 'editor') {
      return (
        <TabErrorBoundary label="Code Editor">
          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            onMount={(editor) => { editorRef.current = editor; }}
          />
        </TabErrorBoundary>
      );
    }

    // ── Kiểm thử / Console ────────────────────────────────────────────────────
    if (component === 'testcase') {
      return (
        <TabErrorBoundary label="Kiểm thử">
          <TestCasePanel
            results={results}
            isSubmitting={isSubmitting}
            sampleTestCases={problem?.testcases?.filter(t => t.is_sample) || []}
            customTestCases={customTestCases}
            setCustomTestCases={setCustomTestCases}
          />
        </TabErrorBoundary>
      );
    }

    // ── Fallback: component không xác định ────────────────────────────────────
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', fontSize: '13px' }}>
        Không tìm thấy component: <code style={{ marginLeft: 6, background: '#f1f5f9', padding: '2px 6px', borderRadius: 4 }}>{component}</code>
      </div>
    );
  }, [problem, currentProblemId, code, language, results, isSubmitting, customTestCases, setCustomTestCases]);

  // ─── iconFactory ──────────────────────────────────────────────────────────────
  const iconFactory = useCallback((node) => {
    const icons = { description: '📄', note: '✏️', editor: '💻', testcase: '🧪' };
    const icon = icons[node.getComponent()];
    return icon ? <span style={{ marginRight: 4, fontSize: 12 }}>{icon}</span> : null;
  }, []);

  const difficultyColor = {
    'Rất Dễ':    { bg: '#dcfce7', color: '#166534' },
    'Dễ':        { bg: '#bbf7d0', color: '#15803d' },
    'Trung Bình':{ bg: '#fef08a', color: '#854d0e' },
    'Khó':       { bg: '#fed7aa', color: '#c2410c' },
    'Rất Khó':   { bg: '#fecaca', color: '#b91c1c' },
  };

  // ─── Mobile layout ────────────────────────────────────────────────────────────
  const renderMobileLayout = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'auto', gap: '8px', padding: '8px' }}>
      <div style={{ minHeight: '400px', background: 'white', borderRadius: '8px', padding: '16px', overflowY: 'auto' }}>
        <ProblemDescription problem={problem} />
      </div>
      <div style={{ height: '400px', background: 'white', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <CodeEditor code={code} setCode={setCode} language={language} setLanguage={setLanguage} onMount={(e) => { editorRef.current = e; }} />
      </div>
      <div style={{ height: '300px', background: 'white', borderRadius: '8px', overflow: 'hidden' }}>
        <TestCasePanel results={results} isSubmitting={isSubmitting} sampleTestCases={problem?.testcases?.filter(t => t.is_sample) || []} customTestCases={customTestCases} setCustomTestCases={setCustomTestCases} />
      </div>
    </div>
  );

  // ─── Desktop: flexlayout docking ─────────────────────────────────────────────
  const renderDesktopLayout = () => (
    <Layout
      model={model}
      factory={factory}
      iconFactory={iconFactory}
      onModelChange={handleModelChange}
      realtimeResize={true}
    />
  );

  return (
    <div className="ps-app-container">
      <style>{`
        @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleUp { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>

      {/* ─── Header ─────────────────────────────────────────────────────────── */}
      <header className="header">
        <div className="header-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Link to="/problems" title="Quay lại danh sách bài tập" style={{ textDecoration: 'none', color: 'var(--bc-ink-500)', fontSize: '20px', display: 'flex', alignItems: 'center' }}>⬅</Link>
          #{problem ? problem.id : '...'} · {problem ? problem.title.toUpperCase() : 'Đang tải...'}
        </div>
        <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button className="btn-run"    onClick={() => handleRunCode(false)} disabled={isSubmitting}>▶ Chạy thử</button>
          <button className="btn-submit" onClick={() => handleRunCode(true)}  disabled={isSubmitting}>✓ Nộp bài</button>
          {!isMobile && (
            <button
              onClick={handleResetLayout}
              title="Reset layout về mặc định"
              style={{ marginLeft: '4px', padding: '6px 10px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: '#475569', fontSize: '12px', fontWeight: '600', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#1e293b'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; }}
            >
              <LayoutTemplate size={14} />
              Reset layout
            </button>
          )}
          <button
            onClick={() => setIsSidebarOpen(true)}
            style={{ marginLeft: '4px', padding: '6px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#475569', transition: 'background-color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            title="Chuyển bài nhanh"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* ─── Main ───────────────────────────────────────────────────────────── */}
      <div className="ps-main">
        {isMobile ? renderMobileLayout() : renderDesktopLayout()}
      </div>

      {/* ─── Modal kết quả nộp bài ──────────────────────────────────────────── */}
      {modalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '20px', animation: 'fadeIn 0.2s ease-out' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', width: '100%', maxWidth: '480px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', overflow: 'hidden', display: 'flex', flexDirection: 'column', animation: 'scaleUp 0.3s cubic-bezier(0.34,1.56,0.64,1)', borderTop: submitStatus === 'success' ? '6px solid #10b981' : '6px solid #ef4444' }}>
            <div style={{ padding: '24px 24px 12px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '8px' }}>{submitStatus === 'success' ? '🎉' : '🥲'}</div>
              <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: '800', color: submitStatus === 'success' ? '#065f46' : '#991b1b' }}>
                {submitStatus === 'success' ? 'TỐT LẮM! BÀI LÀM CHÍNH XÁC!' : 'CHƯA CHÍNH XÁC RỒI!'}
              </h3>
            </div>
            <div style={{ padding: '0 24px 20px', textAlign: 'center', color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>
              {submitStatus === 'success' ? (
                <div>Chúc mừng bạn đã giải thành công bài tập <strong>{problem?.title}</strong>!<br />Tất cả các ca kiểm thử đều đã vượt qua (AC).</div>
              ) : (
                <div>Bài làm của bạn chưa vượt qua hết các ca kiểm thử.<br />Trạng thái: <strong style={{ color: '#ef4444' }}>{overallStatus}</strong>.<br />Đừng nản chí! Hãy xem lại kết quả chạy thử ở góc dưới nhé.</div>
              )}
            </div>
            <div style={{ padding: '16px 24px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {submitStatus === 'success' ? (
                <>
                  {(() => {
                    const nextProb = problem && problems.length > 0 ? problems.find(p => p.id > problem.id) : null;
                    return nextProb ? (
                      <button onClick={() => { setModalOpen(false); navigate(`/problem/${nextProb.id}`); }} style={{ width: '100%', padding: '12px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}>Làm bài tiếp theo ➡️</button>
                    ) : (
                      <div style={{ textAlign: 'center', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>🏆 Bạn đã hoàn thành bài tập cuối cùng!</div>
                    );
                  })()}
                  <button onClick={() => { setModalOpen(false); navigate('/rank'); }} style={{ width: '100%', padding: '10px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>Xem bảng xếp hạng 🏆</button>
                  <button onClick={() => setModalOpen(false)} style={{ width: '100%', padding: '10px', backgroundColor: 'white', color: '#475569', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>Xem lại code / Đóng ✕</button>
                </>
              ) : (
                <>
                  <button onClick={() => setModalOpen(false)} style={{ width: '100%', padding: '12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}>Thử lại / Sửa code ✍️</button>
                  <button onClick={() => { setModalOpen(false); navigate('/tutorials'); }} style={{ width: '100%', padding: '10px', backgroundColor: 'white', color: '#475569', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>Xem hướng dẫn sử dụng 📖</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── Quick Switch Sidebar ────────────────────────────────────────────── */}
      <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)} />
      <div className={`quick-switch-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Danh sách bài tập</h2>
          <button className="sidebar-close-btn" onClick={() => setIsSidebarOpen(false)}><X size={20} /></button>
        </div>
        <div className="sidebar-search">
          <div style={{ position: 'relative' }}>
            <Search size={16} className="sidebar-search-icon" />
            <input type="text" placeholder="Tìm theo mã hoặc tên..." value={sidebarSearchTerm} onChange={e => setSidebarSearchTerm(e.target.value)} />
          </div>
        </div>
        <div className="sidebar-content">
          {problems
            .filter(p => p.title.toLowerCase().includes(sidebarSearchTerm.toLowerCase()) || p.id.toString().includes(sidebarSearchTerm))
            .map(p => {
              const displayId = `P${p.id.toString().padStart(4, '0')}`;
              const isActive  = p.id === (problem?.id || -1);
              const dc        = difficultyColor[p.difficulty] || { bg: '#f1f5f9', color: '#475569' };
              return (
                <div key={p.id} className={`sidebar-card ${isActive ? 'active' : ''}`} onClick={() => { setIsSidebarOpen(false); navigate(`/problem/${p.id}`); }}>
                  <div className="sidebar-card-id">{displayId}</div>
                  <div className="sidebar-card-title">{p.title}</div>
                  <div className="sidebar-card-tags">
                    <span style={{ backgroundColor: dc.bg, color: dc.color }} className="sidebar-tag">{p.difficulty || 'Trung Bình'}</span>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default ProblemSolve;
