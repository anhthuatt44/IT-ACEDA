/**
 * ProblemDescription.jsx
 *
 * Chỉ render nội dung đề bài (Markdown).
 * Tab system (Mô tả / Note) đã được chuyển hoàn toàn sang flexlayout-react.
 * Component này không còn quản lý tab nữa.
 */
import React from 'react';
import { FileText, ArrowRight, CornerDownRight, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import '../styles/draw-note.css'; // vẫn cần cho .pd-desc-panel

const ProblemDescription = ({ problem }) => {
  if (!problem) {
    return (
      <div style={{ padding: '20px', color: '#94a3b8', height: '100%' }}>
        Đang tải...
      </div>
    );
  }

  const md = (text) => (
    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
      {text || ''}
    </ReactMarkdown>
  );

  return (
    // overflow-y: auto để cuộn nội dung đề bài
    // height: 100% để lấp đầy tab content area của flexlayout
    <div style={{ width: '100%', height: '100%', overflowY: 'auto' }}>
      <div className="pd-desc-panel">
        <h2 className="problem-title">
          <FileText size={24} />
          MÔ TẢ BÀI TOÁN
        </h2>
        <div style={{ lineHeight: '1.6' }} className="markdown-content">
          {md(problem.description)}
        </div>

        <h3 className="section-title">
          <ArrowRight size={20} /> Dữ liệu vào
        </h3>
        <div className="markdown-content">{md(problem.input_format)}</div>

        <h3 className="section-title">
          <CornerDownRight size={20} /> Dữ liệu ra
        </h3>
        <div className="markdown-content">{md(problem.output_format)}</div>

        <h3 className="section-title constraints">
          <AlertCircle size={20} /> Ràng buộc
        </h3>
        <div className="markdown-content">{md(problem.constraints)}</div>
      </div>
    </div>
  );
};

export default ProblemDescription;
