import React, { useState } from 'react';

const TestCasePanel = ({ results, isSubmitting, sampleTestCases, customTestCases, setCustomTestCases }) => {
  const [activeTab, setActiveTab] = useState(0);

  // Combine sample testcases and custom testcases for display
  const displayCases = [
    ...sampleTestCases.map((tc, idx) => ({ ...tc, title: `Kiểm thử ${idx + 1}`, isCustom: false })),
    ...customTestCases.map((tc, idx) => ({ ...tc, title: `Tự tạo ${idx + 1}`, isCustom: true, customIndex: idx }))
  ];

  const handleAddCustom = () => {
    setCustomTestCases([...customTestCases, { input_data: '', expected_output: '' }]);
    setActiveTab(displayCases.length); // Switch to the new tab
  };

  const updateCustomCase = (index, field, value) => {
    const newCases = [...customTestCases];
    newCases[index][field] = value;
    setCustomTestCases(newCases);
  };

  const removeCustomCase = (index) => {
    const newCases = customTestCases.filter((_, i) => i !== index);
    setCustomTestCases(newCases);
    if (activeTab >= displayCases.length - 1) setActiveTab(0);
  };

  return (
    <div className="test-cases-panel split-pane-panel">
      <div className="test-cases-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>KIỂM THỬ</span>
        <button onClick={handleAddCustom} className="btn-add-custom">+ Thêm tự tạo</button>
      </div>
      
      <div className="split-pane-content">
        {displayCases.length === 0 ? (
          <div style={{ padding: '20px', color: '#888', fontStyle: 'italic' }}>Không có kiểm thử nào.</div>
        ) : (
          <>
            <div className="test-cases-sidebar">
              {displayCases.map((tc, index) => {
                // Determine result status if available
                let statusClass = '';
                let statusIcon = '';
                if (results && results.length > index) {
                  const res = results[index];
                  if (res.status === 'AC') {
                    statusClass = 'tab-correct';
                    statusIcon = '🟢';
                  } else if (res.status === 'Error') {
                    statusClass = 'tab-error';
                    statusIcon = '🔴';
                  } else {
                    statusClass = 'tab-wrong';
                    statusIcon = '🔴';
                  }
                }

                return (
                  <div 
                    key={index} 
                    className={`test-case-tab ${activeTab === index ? 'active' : ''} ${statusClass}`}
                    onClick={() => setActiveTab(index)}
                  >
                    {statusIcon && <span style={{marginRight: '6px', fontSize: '10px'}}>{statusIcon}</span>}
                    {tc.title}
                  </div>
                );
              })}
            </div>
            
            <div className="test-cases-content-area">
              {isSubmitting ? (
                <div style={{ padding: '20px' }}>Đang chấm...</div>
              ) : activeTab < displayCases.length ? (
                (() => {
                  const tc = displayCases[activeTab];
                  const res = results && results.length > activeTab ? results[activeTab] : null;

                  return (
                    <div className="test-case-detail">
                      {res && (
                        <div className={`status-banner ${res.status === 'AC' ? 'correct' : 'wrong'}`}>
                          {res.status === 'AC' && 'Kết quả đúng (AC)'}
                          {res.status === 'TLE' && 'Quá thời gian cho phép (TLE - Time Limit Exceeded)'}
                          {res.status === 'CE' && 'Lỗi biên dịch (CE - Compilation Error)'}
                          {res.status === 'RTE' && 'Lỗi khi chạy (RTE - Runtime Error)'}
                          {res.status === 'WA' && 'Kết quả sai (WA - Wrong Answer)'}
                          {!['AC', 'TLE', 'CE', 'RTE', 'WA'].includes(res.status) && `Kết quả: ${res.status}`}
                          {res.message && <div style={{ fontSize: '0.85rem', marginTop: '5px' }}>{res.message}</div>}
                        </div>
                      )}

                      <div className="detail-section">
                        <h4>Đầu vào</h4>
                        {tc.isCustom ? (
                          <textarea 
                            value={tc.input_data} 
                            onChange={(e) => updateCustomCase(tc.customIndex, 'input_data', e.target.value)}
                            placeholder="Nhập dữ liệu đầu vào..."
                            rows="4"
                            style={{width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px'}}
                          />
                        ) : (
                          <pre className="data-box">{tc.input_data}</pre>
                        )}
                      </div>

                      {res && res.actual_output !== undefined && (
                        <div className="detail-section">
                          <h4>Đầu ra thực tế</h4>
                          <pre className="data-box actual-output">
                            {res.status === 'TLE' 
                              ? '⚠️ Chương trình chạy vượt quá giới hạn thời gian (Time Limit Exceeded). Có thể chứa vòng lặp vô hạn!'
                              : (res.actual_output || 'Không có kết quả đầu ra.')}
                          </pre>
                        </div>
                      )}

                      <div className="detail-section">
                        <h4>Kết quả mong đợi</h4>
                        {tc.isCustom ? (
                          <textarea 
                            value={tc.expected_output} 
                            onChange={(e) => updateCustomCase(tc.customIndex, 'expected_output', e.target.value)}
                            placeholder="Nhập kết quả mong đợi (Tùy chọn)..."
                            rows="2"
                            style={{width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px'}}
                          />
                        ) : (
                          <pre className="data-box expected-output">{tc.expected_output}</pre>
                        )}
                      </div>

                      {tc.isCustom && (
                        <button 
                          onClick={() => removeCustomCase(tc.customIndex)} 
                          style={{marginTop: '15px', color: 'var(--bc-coral)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline'}}
                        >
                          Xóa kiểm thử này
                        </button>
                      )}
                    </div>
                  );
                })()
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TestCasePanel;
