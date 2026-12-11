import { Navigate, Route, Routes } from 'react-router-dom';
import LearnLayout from './components/LearnLayout.jsx';
import LearnPage from './components/LearnPage.jsx';
import './Learn.css';

export default function Learn() {
  return (
    <Routes>
      <Route element={<LearnLayout />}>
        <Route index element={<Navigate to="roadmap" replace />} />
        <Route path="roadmap" element={<LearnPage tab="roadmap" />} />
        <Route path="paths" element={<LearnPage tab="paths" />} />
        <Route path="paths/:slug" element={<LearnPage tab="paths" />} />
        <Route path="modules" element={<LearnPage tab="modules" />} />
        <Route path="modules/:slug" element={<LearnPage tab="modules" />} />
        <Route path="*" element={<Navigate to="/learn/roadmap" replace />} />
      </Route>
    </Routes>
  );
}
