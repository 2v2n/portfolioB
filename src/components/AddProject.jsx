import React, { useState } from 'react';
import axios from 'axios';

const AddProject = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    githubUrl: '',
    demoUrl: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 입력값 변화 핸들러
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // 등록 버튼 클릭 시 실행
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/projects', formData);

      // 상위(Home)로 새 프로젝트 전달
      if (onAdd) {
        onAdd(response.data);
      }

      // 폼 초기화
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        githubUrl: '',
        demoUrl: '',
      });
    } catch (err) {
      console.error('등록 실패:', err);
      setError('프로젝트 등록 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4">
      <h4>새 프로젝트 등록</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="title" value={formData.title} onChange={handleChange} placeholder="제목" required />
        <textarea className="form-control mb-2" name="description" value={formData.description} onChange={handleChange} placeholder="설명" />
        <input className="form-control mb-2" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="이미지 URL" />
        <input className="form-control mb-2" name="githubUrl" value={formData.githubUrl} onChange={handleChange} placeholder="GitHub 주소" />
        <input className="form-control mb-2" name="demoUrl" value={formData.demoUrl} onChange={handleChange} placeholder="Demo 주소" />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? '등록 중...' : '등록'}
        </button>
      </form>
    </div>
  );
};

export default AddProject;
