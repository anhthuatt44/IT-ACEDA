import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, XCircle, Clock, AlertTriangle, Terminal } from 'lucide-react';

const TestCasePanel = ({ results, isSubmitting, sampleTestCases, customTestCases, setCustomTestCases }) => {
  const [activeTab, setActiveTab] = useState(0);

  // Combine sample testcases and custom testcases for display
  const displayCases = [
    ...sampleTestCases.map((tc, idx) => ({ ...tc, title: `Test ${idx + 1}`, isCustom: false })),
    ...customTestCases.map((tc, idx) => ({ ...tc, title: `Tự tạo ${idx + 1}`, isCustom: true, customIndex: idx }))
  ];

  const handleAddCustom = () => {
    setCustomTestCases([...customTestCases, { input_data: '', expected_output: '' }]);
    setActiveTab(displayCases.length);
  };

  const updateCustomCase = (index, field, value) => {
    const newCases = [...customTestCases];
    newCases[index][field] = value;
    setCustomTestCases(newCases);
  };

  const removeCustomCase = (index) => {
    const newCases = customTestCases.filter((_, i) => i !== index);
    setCustomTestCases(newCases);
    if (activeTab >= displayCases.length - 1) {
      setActiveTab(Math.max(0, displayCases.length - 2));
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: '#0F172A',
      color: '#E2E8F0',
      fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      {/* ─── Top Horizontal Tabs Bar ───────────────────────────────── */}
      <div style={{
        height: '42px',
        minHeight: '42px',
        backgroundColor: '#1E293B',
        borderBottom: '1px solid #334155',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 12px',
        boxSizing: 'border-box'
      }}>
        {/* Horizontal Case Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflowX: 'auto', padding: '2px 0' }}>
          {displayCases.map((tc, index) => {
            const isActive = activeTab === index;
            const res = results && results.length > index ? results[index] : null;

            return (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                type="button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 12px',
                  borderRadius: 6,
                  border: isActive ? '1px solid #FF6B00' : '1px solid #334155',
                  backgroundColor: isActive ? 'rgba(255, 107, 0, 0.15)' : '#0F172A',
                  color: isActive ? '#FFFFFF' : '#94A3B8',
                  fontSize: 12,
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                  outline: 'none'
                }}
              >
                {/* Result icon if available */}
                {res && (
                  res.status === 'AC' ? (
                    <CheckCircle2 size={13} color="#22C55E" />
                  ) : (
                    <XCircle size={13} color="#EF4444" />
                  )
                )}
                <span>{tc.title}</span>

                {/* Delete button for custom cases */}
                {tc.isCustom && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      removeCustomCase(tc.customIndex);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      color: '#94A3B8',
                      marginLeft: 2,
                      cursor: 'pointer'
                    }}
                    title="Xóa test case này"
                  >
                    <Trash2 size={11} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Add custom case button */}
        <button
          onClick={handleAddCustom}
          type="button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            padding: '5px 10px',
            borderRadius: 6,
            border: '1px solid #334155',
            backgroundColor: '#0F172A',
            color: '#CBD5E1',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
          title="Tạo thêm test case tự do để kiểm tra biên"
        >
          <Plus size={13} color="#FF6B00" />
          <span>Thêm testcase</span>
        </button>
      </div>

      {/* ─── Test Case Content Area ───────────────────────────────── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', boxSizing: 'border-box' }}>
        {isSubmitting ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 10, color: '#94A3B8', fontSize: 13 }}>
            <Clock size={16} className="animate-spin" color="#FF6B00" />
            <span>Đang nộp mã và chấm trên máy chủ...</span>
          </div>
        ) : displayCases.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748B', fontSize: 13 }}>
            Chưa có testcase nào. Hãy nhấn &quot;+ Thêm testcase&quot; để tạo.
          </div>
        ) : activeTab < displayCases.length ? (
          (() => {
            const tc = displayCases[activeTab];
            const res = results && results.length > activeTab ? results[activeTab] : null;

            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Status Diagnostic Banner */}
                {res && (
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: 8,
                    border: '1px solid',
                    backgroundColor: res.status === 'AC' ? '#064E3B' : '#450A0A',
                    borderColor: res.status === 'AC' ? '#059669' : '#DC2626',
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 13 }}>
                      {res.status === 'AC' ? <CheckCircle2 size={16} color="#34D399" /> : <AlertTriangle size={16} color="#F87171" />}
                      <span>
                        {res.status === 'AC' && 'Kết quả chính xác (Accepted)'}
                        {res.status === 'WA' && 'Sai kết quả (Wrong Answer)'}
                        {res.status === 'TLE' && 'Quá thời gian thực thi (Time Limit Exceeded)'}
                        {res.status === 'RTE' && 'Lỗi khi chạy chương trình (Runtime Error)'}
                        {res.status === 'CE' && 'Lỗi biên dịch (Compilation Error)'}
                        {!['AC', 'WA', 'TLE', 'RTE', 'CE'].includes(res.status) && `Phán quyết: ${res.status}`}
                      </span>
                    </div>

                    {res.time !== undefined && (
                      <div style={{ fontSize: 11, color: '#CBD5E1', display: 'flex', gap: 12, marginTop: 2 }}>
                        <span>Thời gian: <strong style={{ color: '#FFFFFF' }}>{res.time} ms</strong></span>
                        {res.memory && <span>Bộ nhớ: <strong style={{ color: '#FFFFFF' }}>{res.memory} KB</strong></span>}
                      </div>
                    )}

                    {res.message && (
                      <div style={{ fontSize: 12, color: '#FECACA', marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>
                        {res.message}
                      </div>
                    )}
                  </div>
                )}

                {/* Input & Expected Output Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  {/* Input Block */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 6, letterSpacing: '0.04em' }}>
                      Đầu vào (stdin)
                    </div>
                    {tc.isCustom ? (
                      <textarea
                        value={tc.input_data}
                        onChange={(e) => updateCustomCase(tc.customIndex, 'input_data', e.target.value)}
                        placeholder="Nhập dữ liệu kiểm thử..."
                        rows={4}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: 6,
                          border: '1px solid #334155',
                          backgroundColor: '#050B14',
                          color: '#F1F5F9',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12.5,
                          outline: 'none',
                          boxSizing: 'border-box',
                          resize: 'vertical'
                        }}
                      />
                    ) : (
                      <pre style={{
                        margin: 0,
                        padding: '10px 12px',
                        borderRadius: 6,
                        border: '1px solid #334155',
                        backgroundColor: '#050B14',
                        color: '#F1F5F9',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        minHeight: '60px',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-all'
                      }}>
                        {tc.input_data || '(Trống)'}
                      </pre>
                    )}
                  </div>

                  {/* Expected Output Block */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 6, letterSpacing: '0.04em' }}>
                      Kết quả mong đợi (expected)
                    </div>
                    {tc.isCustom ? (
                      <textarea
                        value={tc.expected_output}
                        onChange={(e) => updateCustomCase(tc.customIndex, 'expected_output', e.target.value)}
                        placeholder="Nhập kết quả kỳ vọng..."
                        rows={4}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: 6,
                          border: '1px solid #334155',
                          backgroundColor: '#050B14',
                          color: '#F1F5F9',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12.5,
                          outline: 'none',
                          boxSizing: 'border-box',
                          resize: 'vertical'
                        }}
                      />
                    ) : (
                      <pre style={{
                        margin: 0,
                        padding: '10px 12px',
                        borderRadius: 6,
                        border: '1px solid #334155',
                        backgroundColor: '#050B14',
                        color: '#F1F5F9',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        minHeight: '60px',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-all'
                      }}>
                        {tc.expected_output || '(Trống)'}
                      </pre>
                    )}
                  </div>
                </div>

                {/* Actual Output Block (Only when results exist) */}
                {res && res.actual_output !== undefined && (
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 6, letterSpacing: '0.04em' }}>
                      Đầu ra thực tế của chương trình (stdout)
                    </div>
                    <pre style={{
                      margin: 0,
                      padding: '10px 12px',
                      borderRadius: 6,
                      border: '1px solid',
                      borderColor: res.status === 'AC' ? '#059669' : '#DC2626',
                      backgroundColor: '#050B14',
                      color: res.status === 'AC' ? '#34D399' : '#F87171',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12.5,
                      lineHeight: 1.5,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all'
                    }}>
                      {res.actual_output || '(Không có dữ liệu in ra màn hình)'}
                    </pre>
                  </div>
                )}
              </div>
            );
          })()
        ) : null}
      </div>
    </div>
  );
};

export default TestCasePanel;
