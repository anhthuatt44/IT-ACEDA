import React, { useState } from 'react';
import {
  Clock,
  HardDrive,
  CheckCircle2,
  Copy,
  Check,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Tag,
  BookOpen
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import '../styles/draw-note.css';

const difficultyConfig = {
  'Rất Dễ': { bg: '#F0FDF4', color: '#16A34A', border: '#BBF7D0', label: 'Rất Dễ' },
  'Dễ': { bg: '#F0FDF4', color: '#16A34A', border: '#BBF7D0', label: 'Dễ' },
  'Easy': { bg: '#F0FDF4', color: '#16A34A', border: '#BBF7D0', label: 'Dễ' },
  'Trung Bình': { bg: '#FFF4EB', color: '#EA580C', border: '#FED7AA', label: 'Trung Bình' },
  'Medium': { bg: '#FFF4EB', color: '#EA580C', border: '#FED7AA', label: 'Trung Bình' },
  'Khó': { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA', label: 'Khó' },
  'Hard': { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA', label: 'Khó' },
  'Rất Khó': { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA', label: 'Rất Khó' },
};

function CopySnippet({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 8px',
        fontSize: 11,
        fontWeight: 600,
        color: copied ? '#16A34A' : '#64748B',
        background: copied ? '#F0FDF4' : '#F1F5F9',
        border: '1px solid',
        borderColor: copied ? '#BBF7D0' : '#E2E8F0',
        borderRadius: 4,
        cursor: 'pointer',
        transition: 'all 0.15s ease'
      }}
      title="Sao chép vào bộ nhớ tạm"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
    </button>
  );
}

const ProblemDescription = ({ problem }) => {
  if (!problem) {
    return (
      <div style={{ padding: '32px', color: '#64748B', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Đang tải nội dung đề bài...
      </div>
    );
  }

  const diffBadge = difficultyConfig[problem.difficulty] || difficultyConfig['Trung Bình'];
  const sampleCases = problem.testcases?.filter(t => t.is_sample) || [];

  const md = (text) => (
    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
      {text || ''}
    </ReactMarkdown>
  );

  return (
    <div style={{ width: '100%', height: '100%', overflowY: 'auto', backgroundColor: '#FFFFFF' }}>
      <div style={{ maxWidth: '860px', padding: '24px 28px 60px', margin: '0 auto', boxSizing: 'border-box' }}>
        
        {/* ─── Header & Metadata Bar ────────────────────────────── */}
        <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#64748B', fontFamily: "'JetBrains Mono', monospace" }}>
              #{problem.id}
            </span>
            <span style={{
              fontSize: 11,
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: 4,
              backgroundColor: diffBadge.bg,
              color: diffBadge.color,
              border: `1px solid ${diffBadge.border}`
            }}>
              {diffBadge.label}
            </span>
          </div>

          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', margin: '0 0 12px', letterSpacing: '-0.02em' }}>
            {problem.title}
          </h1>

          {/* Quick specs chips */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', fontSize: 12, color: '#64748B' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Clock size={14} color="#94A3B8" />
              <span>Thời gian: <strong style={{ color: '#0F172A' }}>{problem.time_limit || '1.0'}s</strong></span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <HardDrive size={14} color="#94A3B8" />
              <span>Bộ nhớ: <strong style={{ color: '#0F172A' }}>{problem.memory_limit || '256'}MB</strong></span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <CheckCircle2 size={14} color="#16A34A" />
              <span>Điểm tối đa: <strong style={{ color: '#0F172A' }}>100</strong></span>
            </div>
          </div>
        </div>

        {/* ─── Problem Statement Body ───────────────────────────── */}
        <div style={{ marginBottom: 28 }}>
          <div style={{
            fontSize: 14.5,
            lineHeight: 1.7,
            color: '#1E293B',
          }} className="markdown-content">
            {md(problem.description)}
          </div>
        </div>

        {/* ─── Input Specification ──────────────────────────────── */}
        {problem.input_format && (
          <div style={{
            marginBottom: 20,
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: 8,
            padding: '16px 18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <ArrowDownRight size={16} color="#3B82F6" />
              <h3 style={{ fontSize: 13, fontWeight: 700, color: '#1E293B', margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Định dạng đầu vào
              </h3>
            </div>
            <div style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.6 }} className="markdown-content">
              {md(problem.input_format)}
            </div>
          </div>
        )}

        {/* ─── Output Specification ─────────────────────────────── */}
        {problem.output_format && (
          <div style={{
            marginBottom: 20,
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: 8,
            padding: '16px 18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <ArrowUpRight size={16} color="#3B82F6" />
              <h3 style={{ fontSize: 13, fontWeight: 700, color: '#1E293B', margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Định dạng đầu ra
              </h3>
            </div>
            <div style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.6 }} className="markdown-content">
              {md(problem.output_format)}
            </div>
          </div>
        )}

        {/* ─── Constraints Callout ──────────────────────────────── */}
        {problem.constraints && (
          <div style={{
            marginBottom: 28,
            background: '#FFF4EB',
            border: '1px solid #FED7AA',
            borderRadius: 8,
            padding: '16px 18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <AlertTriangle size={16} color="#EA580C" />
              <h3 style={{ fontSize: 13, fontWeight: 700, color: '#9A3412', margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Ràng buộc & Giới hạn
              </h3>
            </div>
            <div style={{ fontSize: 13.5, color: '#7C2D12', lineHeight: 1.6 }} className="markdown-content">
              {md(problem.constraints)}
            </div>
          </div>
        )}

        {/* ─── Sample Test Cases (Ví dụ mẫu) ────────────────────── */}
        {sampleCases.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              <BookOpen size={16} color="#FF6B00" />
              Ví dụ mẫu
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {sampleCases.map((tc, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: 8,
                    overflow: 'hidden',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{
                    padding: '8px 14px',
                    background: '#F8FAFC',
                    borderBottom: '1px solid #E2E8F0',
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#475569',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span>Ví dụ {idx + 1}</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '12px 14px' }}>
                    {/* Input box */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Đầu vào</span>
                        <CopySnippet text={tc.input_data} />
                      </div>
                      <pre style={{
                        margin: 0,
                        padding: '8px 10px',
                        background: '#F1F5F9',
                        borderRadius: 6,
                        border: '1px solid #E2E8F0',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        color: '#0F172A',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-all'
                      }}>
                        {tc.input_data || '(Trống)'}
                      </pre>
                    </div>

                    {/* Output box */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Đầu ra</span>
                        <CopySnippet text={tc.expected_output} />
                      </div>
                      <pre style={{
                        margin: 0,
                        padding: '8px 10px',
                        background: '#F1F5F9',
                        borderRadius: 6,
                        border: '1px solid #E2E8F0',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        color: '#0F172A',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-all'
                      }}>
                        {tc.expected_output || '(Trống)'}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProblemDescription;
