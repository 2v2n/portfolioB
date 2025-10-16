import React, { useEffect, useState } from 'react';
import { 
    fetchProjects, 
    createProject, 
    updateProject,
    deleteProject,
     } from '../api/projects';
import { Form, Button, Table, Container } from 'react-bootstrap';

const Admin = () => {
  // 상태: 전체 프로젝트 리스트
  const [projects, setProjects] = useState([]);

  // 상태: 입력 폼 값들
  const [form, setForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
  });

  // 수정 중인 프로젝트 ID 저장 (null이면 새로 등록)
  const [editId, setEditId] = useState(null);

  // 프로젝트 목록 불러오기
  const loadProjects = async () => {
    const data = await fetchProjects();
    setProjects(data);
  };

  // 페이지 처음 열릴 때 프로젝트 목록 로딩
  useEffect(() => {
    loadProjects();
  }, []);

  // 폼 입력 변화 처리
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // 새 프로젝트 등록
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        // 수정 중이면 > PUT 요청
        await updateProject(editId, form);
      } else{
        await createProject(form);       // 서버에 새 프로젝트 POST
      }
        await loadProjects();            // 목록 다시 불러오기
      setForm({                        // 폼 초기화
        title: '',
        description: '',
        imageUrl: '',
        liveUrl: '',
        githubUrl: '',
      });
      setEditId(null);  // 수정 모드 종료
    } catch (err) {
      console.error('저장 실패:', err);
    }
  };

  // 수정 버튼 클릭 > 해당 데이터 폼에 채우기
  const handleEdit = (project) => {
    setForm({
        title: project.title,
        description: project.description,
        imageUrl: project.imageUrl,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
    });
    setEditId(project._id); // 수정중인 항목 ID 저장
  };

  // 프로젝트 삭제
  const handleDelete = async (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      await deleteProject(id);
      await loadProjects(); // 목록 다시 불러오기
    }
  };

  return (
    <Container className="my-5">
      <h2>📌 관리자 페이지</h2>
      <hr />

      {/* 프로젝트 등록 폼 */}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>제목</Form.Label>
          <Form.Control
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="프로젝트 제목"
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>설명</Form.Label>
          <Form.Control
            as="textarea"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="간단한 설명"
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>이미지 URL</Form.Label>
          <Form.Control
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder=" "
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>배포 주소 (Live URL)</Form.Label>
          <Form.Control
            name="liveUrl"
            value={form.liveUrl}
            onChange={handleChange}
            placeholder=" "
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>GitHub 주소</Form.Label>
          <Form.Control
            name="githubUrl"
            value={form.githubUrl}
            onChange={handleChange}
            placeholder=" "
          />
        </Form.Group>

        {/** 등록 or 수정 버튼 */}
        <Button type="submit" variant={editId ? 'warning' : 'success'}>
            {editId ? '수정 완료' : '프로젝트 등록'}
        </Button>{'  '}
        {/** 취소 버튼 */}
        {editId && (
            <Button variant="secondary" onClick={() => {
                setForm({ title: '',
                          description: '',
                          imageUrl: '',
                          liveUrl: '',
                          githubUrl: '',
                       });
                    setEditId(null);
            }}>
                취소
            </Button>
        )}
      </Form>

      <hr />

      {/* 프로젝트 목록 출력 (테이블) */}
      <h4>📋 현재 등록된 프로젝트</h4>
      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>제목</th>
            <th>설명</th>
            <th>Live</th>
            <th>GitHub</th>
            <th>삭제</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project._id}>
              <td>{project.title}</td>
              <td>{project.description}</td>
              <td>
                <a href={project.liveUrl} target="_blank" rel="noreferrer">보기</a>
              </td>
              <td>
                <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
              </td>
              <td>
                <Button variant="outline-warning" size="sm" onClick={() => handleDelete(project)}>
                    수정
                </Button>
              </td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete(project._id)}>
                  삭제
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default Admin;
