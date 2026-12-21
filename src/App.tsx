import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { CharacterPage } from '@/pages/CharacterPage';
import { WorldPage } from '@/pages/WorldPage';
import { RobotPage } from '@/pages/RobotPage';
import { RegisterPage } from '@/pages/RegisterPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/nhan-vat" element={<CharacterPage />} />
          <Route path="/the-gioi" element={<WorldPage />} />
          <Route path="/robot" element={<Navigate to="/robot/navie" replace />} />
          <Route path="/robot/:slug" element={<RobotPage />} />
          <Route path="/dang-ky" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
