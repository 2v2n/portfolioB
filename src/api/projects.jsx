// 방금 만든 api 인스턴트를 import
import api from './api';

// * 전체 프로젝트 목록을 가져오는 함수
export const fetchProjects = async () => {
    const response = await api.get('/projects'); // GET /api/project 요청
    return response.data; // 받은 데이터를 반환
};


// 📌 단일 프로젝트 상세 정보 가져오기
export const fetchProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};

// 📌 새 프로젝트 추가
export const createProject = async (projectData) => {
  const response = await api.post('/projects', projectData);
  return response.data;
};

// 📌 프로젝트 수정
export const updateProject = async (id, updatedData) => {
  const response = await api.put(`/projects/${id}`, updatedData);
  return response.data;
};

// 📌 프로젝트 삭제
export const deleteProject = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};