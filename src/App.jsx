import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import SentimentPage from './pages/SentimentPage';
import NextWordPage from './pages/NextWordPage';
import TextGeneratorPage from './pages/TextGeneratorPage';
import HomePage from './pages/HomePage';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      {/* Background orbs */}
      <div className="orb" style={{ width: '400px', height: '400px', background: 'rgba(99,102,241,0.08)', top: '-100px', left: '-100px' }} />
      <div className="orb" style={{ width: '300px', height: '300px', background: 'rgba(139,92,246,0.06)', bottom: '-80px', right: '-80px' }} />

      <div className="bg-grid" style={{ display: 'flex', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        <Sidebar />
        <main style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sentiment" element={<SentimentPage />} />
            <Route path="/next-word" element={<NextWordPage />} />
            <Route path="/text-generator" element={<TextGeneratorPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
