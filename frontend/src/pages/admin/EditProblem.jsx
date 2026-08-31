import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../utils/auth';

const EditProblem = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        input_format: '',
        output_format: '',
        constraints: '',
        testcases: []
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/problems/${id}`)
            .then(res => {
                setFormData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Problem not found');
                setLoading(false);
            });
    }, [id]);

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
            await api.put(`/admin/problems/${id}`, formData);
            alert('Problem updated successfully!');
            navigate('/admin');
        } catch (err) {
            console.error(err);
            setError('Error updating problem');
        }
    };

    if (loading) return <div>Đang tải dữ liệu...</div>;

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div className="breadcrumb">Bài tập &gt; Chỉnh sửa bài tập</div>
                <h1 className="page-title">Sửa bài tập #{id}</h1>
                <p className="page-subtitle">Cập nhật thông tin và quản lý bộ kiểm thử cho bài tập này.</p>
            </div>
            
            <div className="admin-card top-border-blue">
                {error && <div style={{color: 'var(--bc-coral)', marginBottom: '20px'}}>{error}</div>}
                
                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label>Title</label>
                        <input name="title" value={formData.title} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{marginBottom: 0}}>Description (Supports LaTeX $...$)</label>
                            <label style={{ cursor: 'pointer', fontSize: '11px', background: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                🖼️ Upload ảnh
                                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'description')} style={{ display: 'none' }} />
                            </label>
                        </div>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required></textarea>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <label style={{marginBottom: 0}}>Input Format</label>
                                <label style={{ cursor: 'pointer', fontSize: '11px', background: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    🖼️ Upload ảnh
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'input_format')} style={{ display: 'none' }} />
                                </label>
                            </div>
                            <textarea name="input_format" value={formData.input_format} onChange={handleChange} rows="2"></textarea>
                        </div>
                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <label style={{marginBottom: 0}}>Output Format</label>
                                <label style={{ cursor: 'pointer', fontSize: '11px', background: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    🖼️ Upload ảnh
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'output_format')} style={{ display: 'none' }} />
                                </label>
                            </div>
                            <textarea name="output_format" value={formData.output_format} onChange={handleChange} rows="2"></textarea>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Constraints</label>
                        <input name="constraints" value={formData.constraints} onChange={handleChange} />
                    </div>

                    <div className="testcases-section">
                        <h4>Quản lý Bộ kiểm thử (Test Cases)</h4>
                        {formData.testcases.map((tc, index) => (
                            <div key={index} className="testcase-block">
                                <div className="testcase-header">
                                    <span>Test Case #{index + 1}</span>
                                    <button type="button" onClick={() => removeTestCase(index)} className="btn-remove">Xóa</button>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Input Data</label>
                                        <textarea value={tc.input_data} onChange={(e) => handleTestCaseChange(index, 'input_data', e.target.value)} rows="2" required></textarea>
                                    </div>
                                    <div className="form-group">
                                        <label>Expected Output</label>
                                        <textarea value={tc.expected_output} onChange={(e) => handleTestCaseChange(index, 'expected_output', e.target.value)} rows="2" required></textarea>
                                    </div>
                                </div>
                                <div className="form-group checkbox-group">
                                    <label>
                                        <input type="checkbox" checked={tc.is_sample} onChange={(e) => handleTestCaseChange(index, 'is_sample', e.target.checked)} />
                                        Là mẫu thử (Hiển thị cho học sinh)
                                    </label>
                                </div>
                            </div>
                        ))}
                        <button type="button" onClick={addTestCase} className="btn-secondary">+ Thêm Test Case mới</button>
                    </div>

                    <button type="submit" className="btn-primary">Lưu thay đổi</button>
                </form>
            </div>
        </div>
    );
};

export default EditProblem;
