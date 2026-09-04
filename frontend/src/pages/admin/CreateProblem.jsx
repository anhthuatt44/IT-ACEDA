import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Eye,
  FileText,
  Terminal,
  Plus,
  Trash2,
  FileSpreadsheet,
  Download,
  Upload,
  ChevronDown,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { Layout, Model } from 'flexlayout-react';
import { api } from '../../utils/auth';
import ProblemDescription from '../../components/ProblemDescription';
import '../../styles/flexlayout-custom.css';
import '../../styles/create-problem.css';

// ═══════════════════════════════════════════════════════════════════════════
// Layout model — 3 panels giống ProblemSolve
//   Trái  (40%): Xem trước đề bài  (live preview)
//   Phải-trên (55%): Soạn đề        (dark form)
//   Phải-dưới (45%): Bộ kiểm thử    (test case editor)
// ═══════════════════════════════════════════════════════════════════════════
const CREATE_LAYOUT = {
  global: {
    tabEnableFloat: false,
    tabSetMinWidth: 200,
    tabSetMinHeight: 80,
    borderMinSize: 50,
    splitterSize: 6,
    splitterExtra: 6,
  },
  borders: [],
  layout: {
    type: 'row',
    weight: 100,
    children: [
      {
        type: 'tabset',
        id: 'tabset-preview',
        weight: 40,
        minWidth: 280,
        children: [
          {
            type: 'tab',
            id: 'tab-preview',
            name: 'Xem trước',
            component: 'preview',
            enableClose: false,
          },
        ],
      },
      {
        type: 'row',
        id: 'col-right',
        weight: 60,
        children: [
          {
            type: 'tabset',
            id: 'tabset-form',
            weight: 55,
            minHeight: 150,
            children: [
              {
                type: 'tab',
                id: 'tab-form',
                name: 'Soạn đề',
                component: 'form',
                enableClose: false,
              },
            ],
          },
          {
            type: 'tabset',
            id: 'tabset-testcases',
            weight: 45,
            minHeight: 100,
            children: [
              {
                type: 'tab',
                id: 'tab-testcases',
                name: 'Bộ kiểm thử',
                component: 'testcases',
                enableClose: false,
              },
            ],
          },
        ],
      },
    ],
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// FormPanel — Panel soạn đề bài (dark theme)
// Hiển thị các trường nhập liệu: tên, độ khó, mô tả, input/output format...
// ═══════════════════════════════════════════════════════════════════════════
const FormPanel = ({ formData, onChange, onImageUpload }) => {
  return (
    <div className="cp-form-scroll">
      {/* ─── Row 1: Tên bài tập + Độ khó ──────────────────────── */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
        <div style={{ flex: 2 }}>
          <label className="cp-label">Tên bài tập *</label>
          <input
            className="cp-input"
            value={formData.title}
            onChange={(e) => onChange('title', e.target.value)}
            placeholder="VD: Tổng hai số nguyên"
          />
        </div>
        <div style={{ flex: 1 }}>
          <label className="cp-label">Độ khó</label>
          <select
            className="cp-select"
            value={formData.difficulty}
            onChange={(e) => onChange('difficulty', e.target.value)}
          >
            <option value="Rất Dễ">Rất Dễ</option>
            <option value="Dễ">Dễ</option>
            <option value="Trung Bình">Trung Bình</option>
            <option value="Khó">Khó</option>
            <option value="Rất Khó">Rất Khó</option>
          </select>
        </div>
      </div>

      {/* ─── Row 2: Time limit + Memory limit + Constraints ───── */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
        <div style={{ width: 110 }}>
          <label className="cp-label">Thời gian (s)</label>
          <input
            type="number"
            className="cp-input"
            value={formData.time_limit}
            onChange={(e) => onChange('time_limit', Number(e.target.value) || 1)}
            min={1}
            max={30}
          />
        </div>
        <div style={{ width: 120 }}>
          <label className="cp-label">Bộ nhớ (MB)</label>
          <input
            type="number"
            className="cp-input"
            value={formData.memory_limit}
            onChange={(e) => onChange('memory_limit', Number(e.target.value) || 128)}
            min={16}
            max={1024}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label className="cp-label">Ràng buộc & Giới hạn</label>
          <input
            className="cp-input"
            value={formData.constraints}
            onChange={(e) => onChange('constraints', e.target.value)}
            placeholder="VD: $1 \le N \le 10^5$"
          />
        </div>
      </div>

      {/* ─── Mô tả bài toán (textarea lớn) ────────────────────── */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label className="cp-label" style={{ marginBottom: 0 }}>
            Mô tả bài toán * (Markdown & LaTeX)
          </label>
          <label className="cp-upload-btn">
            🖼️ Upload ảnh
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onImageUpload(e, 'description')}
              style={{ display: 'none' }}
            />
          </label>
        </div>
        <textarea
          className="cp-textarea"
          value={formData.description}
          onChange={(e) => onChange('description', e.target.value)}
          rows={8}
          placeholder={"Nhập nội dung đề bài...\n\nHỗ trợ **Markdown** và công thức $LaTeX$"}
        />
      </div>

      {/* ─── Input Format + Output Format (song song) ──────────── */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <label className="cp-label" style={{ marginBottom: 0 }}>Định dạng đầu vào</label>
            <label className="cp-upload-btn">
              🖼️
              <input type="file" accept="image/*" onChange={(e) => onImageUpload(e, 'input_format')} style={{ display: 'none' }} />
            </label>
          </div>
          <textarea
            className="cp-textarea"
            value={formData.input_format}
            onChange={(e) => onChange('input_format', e.target.value)}
            rows={3}
            placeholder="Mô tả dữ liệu đầu vào..."
          />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <label className="cp-label" style={{ marginBottom: 0 }}>Định dạng đầu ra</label>
            <label className="cp-upload-btn">
              🖼️
              <input type="file" accept="image/*" onChange={(e) => onImageUpload(e, 'output_format')} style={{ display: 'none' }} />
            </label>
          </div>
          <textarea
            className="cp-textarea"
            value={formData.output_format}
            onChange={(e) => onChange('output_format', e.target.value)}
            rows={3}
            placeholder="Mô tả kết quả đầu ra..."
          />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// TestCaseEditor — Panel quản lý bộ kiểm thử (dark theme, tabs ngang)
// Giao diện giống TestCasePanel ở trang làm bài nhưng full-edit
// ═══════════════════════════════════════════════════════════════════════════
const TestCaseEditor = ({ testcases, onChange, onAdd, onRemove }) => {
  const [activeTab, setActiveTab] = useState(0);

  // Clamp tab index to valid range khi testcases thay đổi
  const currentTab = Math.max(0, Math.min(activeTab, testcases.length - 1));
  const tc = testcases[currentTab];

  const handleRemove = (index) => {
    onRemove(index);
    // Điều chỉnh active tab sau khi xoá
    if (currentTab >= testcases.length - 1) {
      setActiveTab(Math.max(0, testcases.length - 2));
    } else if (currentTab > index) {
      setActiveTab(currentTab - 1);
    }
  };

  return (
    <div className="cp-tc-container">
      {/* ─── Toolbar: tabs ngang cho từng test case ────────────── */}
      <div className="cp-tc-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflowX: 'auto', padding: '2px 0' }}>
          {testcases.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`cp-tc-tab${currentTab === index ? ' active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              <span>Test {index + 1}</span>
              {testcases.length > 1 && (
                <span
                  onClick={(e) => { e.stopPropagation(); handleRemove(index); }}
                  style={{ display: 'inline-flex', alignItems: 'center', color: '#94A3B8', marginLeft: 2, cursor: 'pointer' }}
                  title="Xóa test case"
                >
                  <Trash2 size={11} />
                </span>
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="cp-tc-add-btn"
          onClick={() => { onAdd(); setActiveTab(testcases.length); }}
        >
          <Plus size={13} color="#FF6B00" />
          <span>Thêm Test Case</span>
        </button>
      </div>

      {/* ─── Nội dung test case đang chọn ─────────────────────── */}
      <div className="cp-tc-content">
        {tc ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Input Data + Expected Output grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <label className="cp-label">Đầu vào (Input Data)</label>
                <textarea
                  className="cp-textarea"
                  value={tc.input_data}
                  onChange={(e) => onChange(currentTab, 'input_data', e.target.value)}
                  rows={4}
                  placeholder="Nhập dữ liệu test..."
                />
              </div>
              <div>
                <label className="cp-label">Kết quả mong đợi (Expected Output)</label>
                <textarea
                  className="cp-textarea"
                  value={tc.expected_output}
                  onChange={(e) => onChange(currentTab, 'expected_output', e.target.value)}
                  rows={4}
                  placeholder="Nhập kết quả kỳ vọng..."
                />
              </div>
            </div>

            {/* Sample checkbox + Delete button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label className="cp-checkbox-label">
                <input
                  type="checkbox"
                  checked={tc.is_sample}
                  onChange={(e) => onChange(currentTab, 'is_sample', e.target.checked)}
                />
                Là ví dụ mẫu (Hiển thị cho học sinh trong đề bài)
              </label>
              {testcases.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemove(currentTab)}
                  className="cp-tc-delete-btn"
                >
                  <Trash2 size={12} />
                  <span>Xóa Test #{currentTab + 1}</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748B', fontSize: 13 }}>
            {"Chưa có test case nào. Nhấn \"+ Thêm Test Case\" để tạo."}
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// CreateProblem — Main Component
// Full-screen IDE layout với flexlayout-react resizable panels
// ═══════════════════════════════════════════════════════════════════════════
const CreateProblem = () => {
  const navigate = useNavigate();
  const [model] = useState(() => Model.fromJson(CREATE_LAYOUT));
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Trung Bình',
    input_format: '',
    output_format: '',
    constraints: '',
    time_limit: 1,
    memory_limit: 128,
    testcases: [{ input_data: '', expected_output: '', is_sample: true }],
  });

  // ─── Override admin layout cho full-screen mode ──────────────────────────
  // Tạm thời loại bỏ padding/max-width của .admin-main-content để
  // CreateProblem chiếm toàn bộ không gian có sẵn.
  useEffect(() => {
    const layoutEl = document.querySelector('.admin-layout');
    const mainEl = document.querySelector('.admin-main-content');

    if (layoutEl) {
      layoutEl.style.height = '100vh';
      layoutEl.style.minHeight = '100vh';
      layoutEl.style.overflow = 'hidden';
    }
    if (mainEl) {
      mainEl.style.padding = '0';
      mainEl.style.maxWidth = 'none';
      mainEl.style.margin = '0';
      mainEl.style.overflow = 'hidden';
      mainEl.style.display = 'flex';
      mainEl.style.flexDirection = 'column';
      mainEl.style.minHeight = '0';
    }

    return () => {
      if (layoutEl) layoutEl.style.cssText = '';
      if (mainEl) mainEl.style.cssText = '';
    };
  }, []);

  // ─── Form state handlers ────────────────────────────────────────────────
  const handleChange = useCallback((name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleTestCaseChange = useCallback((index, field, value) => {
    setFormData((prev) => {
      const newTestcases = [...prev.testcases];
      newTestcases[index] = { ...newTestcases[index], [field]: value };
      return { ...prev, testcases: newTestcases };
    });
  }, []);

  const addTestCase = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      testcases: [...prev.testcases, { input_data: '', expected_output: '', is_sample: false }],
    }));
  }, []);

  const removeTestCase = useCallback((index) => {
    setFormData((prev) => {
      if (prev.testcases.length <= 1) return prev; // Giữ ít nhất 1 test case
      return {
        ...prev,
        testcases: prev.testcases.filter((_, i) => i !== index),
      };
    });
  }, []);

  const handleImageUpload = useCallback(async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;
    const uploadData = new FormData();
    uploadData.append('image', file);
    try {
      const res = await api.post('/admin/upload-image', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const markdownImage = `\n![Hình ảnh](${res.data.url})\n`;
      setFormData((prev) => ({
        ...prev,
        [field]: prev[field] + markdownImage,
      }));
    } catch (err) {
      console.error(err);
      alert("Lỗi khi upload ảnh");
    }
  }, []);

  const fileInputRef = useRef(null);

  // ─── Export/Download Excel Template (bang_mau.xlsx) ─────────────────────
  const handleDownloadTemplate = useCallback(() => {
    const headers = [
      'Tên bài tập (title)',
      'Độ khó (difficulty)',
      'Mô tả bài toán (description)',
      'Định dạng Đầu vào (input_format)',
      'Định dạng Đầu ra (output_format)',
      'Input Data: Dữ liệu vào',
      'Expected Output: Kết quả mong đợi',
      'Checkbox đánh dấu test case công khai cho học sinh',
      'time_limit mặc định: 1 giây',
      'memory_limit: mặc định: 128 MB',
    ];

    const sampleRows = [];
    const title = formData.title || 'Giải phương trình';
    const difficulty = formData.difficulty || 'Trung Bình';
    const description =
      formData.description ||
      'Cho phương trình có dạng: $(x - a)(x - b)(x - c) = 0$, với $a, b, c$ là các hằng số.\n\nYêu cầu: Cho ba số nguyên $a, b, c$, hãy đếm số nghiệm phân biệt của phương trình.';
    const input_format =
      formData.input_format || '3 số nguyên $a, b, c$ cách nhau bằng kí tự khoảng trắng.';
    const output_format =
      formData.output_format || 'Ghi ra một số nguyên là số nghiệm phân biệt.';
    const time_limit = formData.time_limit || 1;
    const memory_limit = formData.memory_limit || 128;

    const tcs =
      formData.testcases.length > 0 && formData.testcases[0].input_data
        ? formData.testcases
        : [
            { input_data: '2 2 4', expected_output: '2', is_sample: true },
            { input_data: '1 2 3', expected_output: '3', is_sample: true },
            { input_data: '5 5 5', expected_output: '1', is_sample: false },
          ];

    tcs.forEach((tc, idx) => {
      sampleRows.push([
        idx === 0 ? title : '',
        idx === 0 ? difficulty : '',
        idx === 0 ? description : '',
        idx === 0 ? input_format : '',
        idx === 0 ? output_format : '',
        tc.input_data,
        tc.expected_output,
        tc.is_sample ? 'TRUE' : 'FALSE',
        idx === 0 ? time_limit : '',
        idx === 0 ? memory_limit : '',
      ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);

    worksheet['!cols'] = [
      { wch: 25 }, // title
      { wch: 15 }, // difficulty
      { wch: 45 }, // description
      { wch: 30 }, // input_format
      { wch: 30 }, // output_format
      { wch: 22 }, // input_data
      { wch: 22 }, // expected_output
      { wch: 32 }, // is_sample
      { wch: 18 }, // time_limit
      { wch: 18 }, // memory_limit
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Bài Tập');
    XLSX.writeFile(workbook, 'bang_mau.xlsx');
  }, [formData]);

  // ─── Import Problem from Excel (.xlsx) ───────────────────────────────────
  const handleImportExcel = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });

        if (!rows || rows.length < 2) {
          alert('File Excel không có dữ liệu hợp lệ!');
          return;
        }

        let headerRowIndex = 0;
        let headerRow = rows[0].map((c) => String(c).toLowerCase().trim());

        if (
          !headerRow.some(
            (c) =>
              c.includes('title') ||
              c.includes('tên bài') ||
              c.includes('mô tả') ||
              c.includes('input')
          )
        ) {
          if (rows.length > 1) {
            const nextRow = rows[1].map((c) => String(c).toLowerCase().trim());
            if (
              nextRow.some(
                (c) =>
                  c.includes('title') ||
                  c.includes('tên bài') ||
                  c.includes('mô tả') ||
                  c.includes('input')
              )
            ) {
              headerRowIndex = 1;
              headerRow = nextRow;
            }
          }
        }

        const findCol = (keywords, fallbackIdx) => {
          const idx = headerRow.findIndex((h) => keywords.some((k) => h.includes(k)));
          return idx !== -1 ? idx : fallbackIdx;
        };

        const titleCol = findCol(['title', 'tên bài'], 0);
        const diffCol = findCol(['difficulty', 'độ khó'], 1);
        const descCol = findCol(['description', 'mô tả'], 2);
        const inFmtCol = findCol(['định dạng đầu vào', 'input_format', 'đầu vào'], 3);
        const outFmtCol = findCol(['định dạng đầu ra', 'output_format', 'đầu ra'], 4);
        const tcInCol = findCol(['input data', 'dữ liệu vào', 'input'], 5);
        const tcOutCol = findCol(['expected output', 'kết quả mong đợi', 'expected', 'output'], 6);
        const tcSampleCol = findCol(['checkbox', 'công khai', 'is_sample', 'sample', 'ví dụ'], 7);
        const timeCol = findCol(['time_limit', 'thời gian'], 8);
        const memCol = findCol(['memory_limit', 'bộ nhớ'], 9);

        let parsedTitle = '';
        let parsedDiff = 'Trung Bình';
        let parsedDesc = '';
        let parsedInFmt = '';
        let parsedOutFmt = '';
        let parsedTime = 1;
        let parsedMem = 128;
        const parsedTestCases = [];

        for (let i = headerRowIndex + 1; i < rows.length; i++) {
          const row = rows[i];
          if (!row || row.every((cell) => String(cell).trim() === '')) continue;

          if (row[titleCol] && !parsedTitle) {
            parsedTitle = String(row[titleCol]).trim();
          }
          if (row[diffCol] && parsedDiff === 'Trung Bình') {
            parsedDiff = String(row[diffCol]).trim() || 'Trung Bình';
          }
          if (row[descCol] && !parsedDesc) {
            parsedDesc = String(row[descCol]).trim();
          }
          if (row[inFmtCol] && !parsedInFmt) {
            parsedInFmt = String(row[inFmtCol]).trim();
          }
          if (row[outFmtCol] && !parsedOutFmt) {
            parsedOutFmt = String(row[outFmtCol]).trim();
          }
          if (row[timeCol] && row[timeCol] !== '') {
            parsedTime = Number(row[timeCol]) || 1;
          }
          if (row[memCol] && row[memCol] !== '') {
            parsedMem = Number(row[memCol]) || 128;
          }

          const inVal = row[tcInCol] !== undefined ? String(row[tcInCol]).trim() : '';
          const outVal = row[tcOutCol] !== undefined ? String(row[tcOutCol]).trim() : '';
          const sampleRaw =
            row[tcSampleCol] !== undefined ? String(row[tcSampleCol]).trim().toUpperCase() : '';
          const isSample =
            sampleRaw === 'TRUE' ||
            sampleRaw === '1' ||
            sampleRaw === 'X' ||
            sampleRaw === 'ĐÚNG' ||
            sampleRaw === 'YES';

          if (inVal !== '' || outVal !== '') {
            parsedTestCases.push({
              input_data: inVal,
              expected_output: outVal,
              is_sample: parsedTestCases.length === 0 ? true : isSample,
            });
          }
        }

        setFormData((prev) => ({
          ...prev,
          title: parsedTitle || prev.title,
          difficulty: parsedDiff || prev.difficulty,
          description: parsedDesc || prev.description,
          input_format: parsedInFmt || prev.input_format,
          output_format: parsedOutFmt || prev.output_format,
          time_limit: parsedTime || prev.time_limit,
          memory_limit: parsedMem || prev.memory_limit,
          testcases: parsedTestCases.length > 0 ? parsedTestCases : prev.testcases,
        }));

        alert(
          `Đã nhập thành công đề bài từ Excel: "${parsedTitle || 'Đề bài'}" với ${parsedTestCases.length} bộ test case!`
        );
      } catch (err) {
        console.error('Error importing excel:', err);
        alert('Có lỗi xảy ra khi đọc file Excel. Vui lòng kiểm tra định dạng file!');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsBinaryString(file);
  }, []);

  // ─── Submit: Lưu bài tập mới ───────────────────────────────────────────
  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      alert("Vui lòng nhập tên bài tập");
      return;
    }
    if (!formData.description.trim()) {
      alert("Vui lòng nhập mô tả bài toán");
      return;
    }
    setIsSaving(true);
    try {
      await api.post('/admin/problems', formData);
      alert("Bài tập đã được tạo thành công!");
      setFormData({
        title: '',
        description: '',
        difficulty: 'Trung Bình',
        input_format: '',
        output_format: '',
        constraints: '',
        time_limit: 1,
        memory_limit: 128,
        testcases: [{ input_data: '', expected_output: '', is_sample: true }],
      });
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tạo bài tập");
    } finally {
      setIsSaving(false);
    }
  };

  // ─── Build preview problem object từ form data ──────────────────────────
  const previewProblem = {
    id: '?',
    title: formData.title || 'Tên bài tập...',
    description: formData.description || '*Nhập mô tả bài toán ở panel "Soạn đề" bên phải để xem trước tại đây...*',
    difficulty: formData.difficulty,
    input_format: formData.input_format,
    output_format: formData.output_format,
    constraints: formData.constraints,
    time_limit: formData.time_limit,
    memory_limit: formData.memory_limit,
    testcases: formData.testcases,
  };

  // ─── flexlayout factory ─────────────────────────────────────────────────
  const factory = useCallback(
    (node) => {
      const component = node.getComponent();

      if (component === 'preview') {
        return <ProblemDescription problem={previewProblem} />;
      }

      if (component === 'form') {
        return (
          <FormPanel
            formData={formData}
            onChange={handleChange}
            onImageUpload={handleImageUpload}
          />
        );
      }

      if (component === 'testcases') {
        return (
          <TestCaseEditor
            testcases={formData.testcases}
            onChange={handleTestCaseChange}
            onAdd={addTestCase}
            onRemove={removeTestCase}
          />
        );
      }

      return null;
    },
    [formData, handleChange, handleTestCaseChange, addTestCase, removeTestCase, handleImageUpload]
  );

  // ─── Icon factory (icons cho tab bar) ───────────────────────────────────
  const iconFactory = useCallback((node) => {
    const comp = node.getComponent();
    if (comp === 'preview')
      return <Eye size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />;
    if (comp === 'form')
      return <FileText size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />;
    if (comp === 'testcases')
      return <Terminal size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />;
    return null;
  }, []);

  // ─── Render ─────────────────────────────────────────────────────────────
  return (
    <div className="cp-container">
      {/* ─── Header (dark bar giống ProblemSolve) ──────────────── */}
      <header className="cp-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link
            to="/admin"
            className="cp-back-btn"
            title="Quay lại trang quản trị"
          >
            <ArrowLeft size={16} />
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#64748B', fontFamily: "'JetBrains Mono', monospace" }}>
              #?
            </span>
            <span style={{ color: '#475569', fontSize: 14 }}>•</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#F1F5F9', letterSpacing: '-0.01em' }}>
              {formData.title || 'Tạo bài tập mới'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* ─── Nút Excel: Tải mẫu & Nhập đề ──────────────────── */}
          <div className="cp-excel-dropdown-wrapper">
            <button
              type="button"
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className="cp-excel-btn"
              title="Nhấn để nhập file Excel (.xlsx) hoặc rê chuột để chọn chức năng"
            >
              <FileSpreadsheet size={15} color="#10B981" />
              <span>Nhập file Excel (.xlsx)</span>
              <ChevronDown size={13} color="#94A3B8" />
            </button>

            <div className="cp-excel-menu">
              <button
                type="button"
                className="cp-excel-menu-item highlight"
                onClick={handleDownloadTemplate}
              >
                <Download size={14} color="#10B981" />
                <span>Tải bản mẫu (bang_mau.xlsx)</span>
              </button>

              <button
                type="button"
                className="cp-excel-menu-item"
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
              >
                <Upload size={14} color="#38BDF8" />
                <span>Nhập đề từ file Excel (.xlsx)</span>
              </button>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              accept=".xlsx, .xls"
              onChange={handleImportExcel}
              style={{ display: 'none' }}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="cp-save-btn"
          >
            <Save size={13} />
            <span>{isSaving ? "Đang lưu..." : "Lưu bài tập"}</span>
          </button>
        </div>
      </header>

      {/* ─── Main: flexlayout resizable panels ─────────────────── */}
      <div className="cp-main">
        <Layout
          model={model}
          factory={factory}
          iconFactory={iconFactory}
        />
      </div>
    </div>
  );
};

export default CreateProblem;
