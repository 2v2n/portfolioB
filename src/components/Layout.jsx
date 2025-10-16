import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';

const Layout = () => {
  return (
    <>
      {/* 상단 네비게이션 */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={NavLink} to="/">포트폴리오</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link as={NavLink} to="/admin">Admin</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 각 페이지가 렌더링될 자리 */}
      <Container>
        <Outlet />
      </Container>

      {/* 하단 푸터 */}
      <footer className="text-center py-4 mt-5 border-top text-muted">
        © {new Date().getFullYear()} My Portfolio
      </footer>
    </>
  );
};

export default Layout;
