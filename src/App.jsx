import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout이 공통으로 감싸는 라우트 그룹 */}
        <Route element={<Layout />}>
          {/* index → 기본 주소 "/" */}
          <Route index element={<Home />} />

          {/* /admin 주소 */}
          <Route path="admin" element={<Admin />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
