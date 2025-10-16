import React, { useEffect, useState } from 'react';
import { fetchProjects } from '../api/projects';
import ProjectCard from '../components/ProjectCard';
import AddProject from '../components/AddProject'; // ✅ 추가

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        console.error('프로젝트 불러오기 실패:', err);
      } finally {
        setLoading(false);
      }
    };

    getProjects();
  }, []);

  // 등록된 새 프로젝트를 리스트에 추가
  const handleAddProject = (newProject) => {
    setProjects(prev => [...prev, newProject]);
  };

  if (loading) return <div className="container mt-4">로딩 중 ...</div>;

  return (
    <div className="container mt-4">
      <h1>프로젝트 리스트 (홈)</h1>

      {/* ✅ 등록 폼 표시 */}
      <AddProject onAdd={handleAddProject} />

      {/* 리스트 출력 */}
      {projects.length === 0 ? (
        <p>등록된 프로젝트가 없습니다.</p>
      ) : (
        projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))
      )}
    </div>
  );
};

export default Home;
