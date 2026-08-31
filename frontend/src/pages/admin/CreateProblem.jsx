import { useState } from 'react';
import { api } from '../../utils/auth';

const CreateProblem = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        difficulty: 'Trung Bình',
        input_format: '',
        output_format: '',
        constraints: '',
        testcases: [{ input_data: '', expected_output: '', is_sample: true }]
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTestCaseChange = (index, field, value) => {
        const newTestcases = [...formData.testcases];
        newTestcases[index][field] = value;
        setFormData({ ...formData, testcases: newTestcases });
    };

    const handleImageUpload = async (e, field) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadData = new FormData();
        uploadData.append('image', file);

        try {
            const res = await api.post('/admin/upload-image', uploadData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const imgUrl = res.data.url;
            const markdownImage = `\n![Hình ảnh](${imgUrl})\n`;
            setFormData(prev => ({
                ...prev,
                [field]: prev[field] + markdownImage
            }));
        } catch (err) {
            console.error(err);
            alert('Lỗi khi upload ảnh');
        }
    };

    const addTestCase = () => {
        setFormData({
            ...formData,
            testcases: [...formData.testcases, { input_data: '', expected_output: '', is_sample: false }]
        });
    };

    const removeTestCase = (index) => {
        const newTestcases = formData.testcases.filter((_, i) => i !== index);
        setFormData({ ...formData, testcases: newTestcases });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/problems', formData);
            alert('Bài tập đã được tạo thành công!');
            setFormData({
                title: '', description: '', difficulty: 'Trung Bình', input_format: '', output_format: '', constraints: '',
                testcases: [{ input_data: '', expected_output: '', is_sample: true }]
            });
            setError('');
        } catch (err) {
            console.error(err);
            setError('Lỗi khi tạo bài tập');
        }
    };

    const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '4px' };
    const inputStyle = { width: '100%', padding: '8px 10px', fontSize: '13px', borderRadius: '4px', border: '1px solid #ccc', outline: 'none' };
    
    return (
        <div className="admin-page">
            <div className="admin-page-header" style={{ marginBottom: '15px' }}>
                <h1 className="page-title" style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Thêm bài tập mới</h1>
                <p className="page-subtitle" style={{ fontSize: '13px' }}>Cấu hình thông tin, định dạng đầu vào/đầu ra và các bộ test.</p>
            </div>
            
            <div className="admin-card top-border-blue" style={{ padding: '20px' }}>
                {error && <div style={{color: 'var(--bc-coral)', marginBottom: '15px', fontSize: '13px'}}>{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '12px' }}>
                        <div style={{ flex: 2 }}>
                            <label style={labelStyle}>Tên bài tập</label>
                            <input name="title" value={formData.title} onChange={handleChange} required style={inputStyle} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Độ khó</label>
                            <select name="difficulty" value={formData.difficulty} onChange={handleChange} style={inputStyle}>
                                <option value="Rất Dễ">Rất Dễ</option>
                                <option value="Dễ">Dễ</option>
                                <option value="Trung Bình">Trung Bình</option>
                                <option value="Khó">Khó</option>
                                <option value="Rất Khó">Rất Khó</option>
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Giới hạn (Constraints)</label>
                            <input name="constraints" value={formData.constraints} onChange={handleChange} style={inputStyle} placeholder="VD: 1 <= N <= 10^5" />
                        </div>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{...labelStyle, marginBottom: 0}}>Mô tả bài toán (Hỗ trợ Markdown & LaTeX)</label>
                            <label style={{ cursor: 'pointer', fontSize: '11px', background: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                🖼️ Upload ảnh
                                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'description')} style={{ display: 'none' }} />
                            </label>
                        </div>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required style={{...inputStyle, resize: 'vertical'}}></textarea>
                    </div>

                    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <label style={{...labelStyle, marginBottom: 0}}>Định dạng Đầu vào (Input)</label>
                                <label style={{ cursor: 'pointer', fontSize: '11px', background: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    🖼️ Upload ảnh
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'input_format')} style={{ display: 'none' }} />
                                </label>
                            </div>
                            <textarea name="input_format" value={formData.input_format} onChange={handleChange} rows="2" style={{...inputStyle, resize: 'vertical'}}></textarea>
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <label style={{...labelStyle, marginBottom: 0}}>Định dạng Đầu ra (Output)</label>
                                <label style={{ cursor: 'pointer', fontSize: '11px', background: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    🖼️ Upload ảnh
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'output_format')} style={{ display: 'none' }} />
                                </label>
                            </div>
                            <textarea name="output_format" value={formData.output_format} onChange={handleChange} rows="2" style={{...inputStyle, resize: 'vertical'}}></textarea>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid #eee', paddingTop: '15px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                            <h4 style={{ margin: 0, fontSize: '14px', color: '#333' }}>Bộ Test (Test Cases)</h4>
                            <button type="button" onClick={addTestCase} style={{ padding: '4px 10px', fontSize: '12px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}>+ Thêm Test Case</button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {formData.testcases.map((tc, index) => (
                                <div key={index} style={{ background: '#f9f9f9', border: '1px solid #eaeaea', borderRadius: '6px', padding: '10px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#666' }}>Test Case #{index + 1}</div>
                                        {index > 0 && <button type="button" onClick={() => removeTestCase(index)} style={{ background: 'none', border: 'none', color: '#d32f2f', fontSize: '12px', cursor: 'pointer', padding: 0 }}>Xoá</button>}
                                    </div>
                                    <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                                        <div style={{ flex: 1 }}>
                                            <label style={{...labelStyle, fontSize: '11px'}}>Input Data</label>
                                            <textarea value={tc.input_data} onChange={(e) => handleTestCaseChange(index, 'input_data', e.target.value)} rows="2" required style={{...inputStyle, fontFamily: 'monospace'}}></textarea>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <label style={{...labelStyle, fontSize: '11px'}}>Expected Output</label>
                                            <textarea value={tc.expected_output} onChange={(e) => handleTestCaseChange(index, 'expected_output', e.target.value)} rows="2" required style={{...inputStyle, fontFamily: 'monospace'}}></textarea>
                                        </div>
                                        <div style={{ width: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', cursor: 'pointer', marginTop: '18px' }}>
                                                <input type="checkbox" checked={tc.is_sample} onChange={(e) => handleTestCaseChange(index, 'is_sample', e.target.checked)} />
                                                Là ví dụ (Sample)
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginTop: '20px', textAlign: 'right' }}>
                        <button type="submit" style={{ background: 'var(--bc-teal)', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '4px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}>Lưu Bài Tập</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateProblem;
