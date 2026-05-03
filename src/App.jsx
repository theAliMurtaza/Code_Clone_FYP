import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Projects from './pages/Projects';
import CloneViewer from './pages/CloneViewer';
import Analytics from './pages/Analytics';
import Benchmark from './pages/Benchmark';
import Settings from './pages/Settings';
import Login from './pages/Login';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/"           element={<Dashboard />} />
            <Route path="/upload"     element={<Upload />} />
            <Route path="/projects"   element={<Projects />} />
            <Route path="/compare"    element={<CloneViewer />} />
            <Route path="/analytics"  element={<Analytics />} />
            <Route path="/benchmark"  element={<Benchmark />} />
            <Route path="/settings"   element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
