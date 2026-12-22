import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { HomePage } from '@/pages/HomePage';
import { CharacterPage } from '@/pages/CharacterPage';
import { WorldPage } from '@/pages/WorldPage';
import { RobotPage } from '@/pages/RobotPage';
import { NewsPage } from '@/pages/NewsPage';
import { RegisterPage } from '@/pages/RegisterPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/character" element={<CharacterPage />} />
          <Route path="/world" element={<WorldPage />} />
          <Route path="/robot" element={<Navigate to="/robot/navie" replace />} />
          <Route path="/robot/:slug" element={<RobotPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
