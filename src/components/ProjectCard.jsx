// React 에서 컴포넌트를 만들기 위한 기본 import
import React from 'react';
// Bootstrap에서 제공하는 카드와 버튼 UI 컴포넌트를 import
import { Card, Button } from 'react-bootstrap';

// props로 project 객체를 받아서 표시하는 컴포넌트
const ProjectCard = ({ project }) => {
  return (
    // 카드 전체를 감싸는 UI
    <Card className="mb-3">
      
      {/* 프로젝트에 이미지가 있으면 보여줌 */}
      {project.imageUrl && (
        <Card.Img
          variant="top"
          src={project.imageUrl}
          alt={project.title}
        />
      )}

      {/* 카드 안의 텍스트 영역 */}
      <Card.Body>
        {/* 프로젝트 제목 */}
        <Card.Title>{project.title}</Card.Title>

        {/* 프로젝트 설명 */}
        <Card.Text>{project.description}</Card.Text>

        {/* 배포된 사이트로 이동하는 버튼 */}
        {project.liveUrl && (
          <Button
            variant="primary"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            데모 보기
          </Button>
        )}

        {' '}

        {/* 깃허브 저장소로 이동하는 버튼 */}
        {project.githubUrl && (
          <Button
            variant="secondary"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            깃허브
          </Button>
        )}
      </Card.Body>
    </Card>
  );
};

// 외부에서 사용할 수 있게 export
export default ProjectCard