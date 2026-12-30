import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import FloatingContact from './components/FloatingContact'
import { profile } from './lib/data'
import Portfolio from './pages/Portfolio'
import ProjectDetail from './pages/ProjectDetail'
import JourneyDetail from './pages/JourneyDetail'
import OutreachGuide from './pages/OutreachGuide'
import AiGuide from './pages/AiGuide'

export default function App() {
  return (
    <BrowserRouter>
      {/* .with-dock keeps a right gutter on md+ for the floating buttons */}
      <div className="with-dock">
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/journey/:id" element={<JourneyDetail />} />
          <Route path="/reel/outreach-setup" element={<OutreachGuide />} />
          <Route path="/posts/ai-applications" element={<AiGuide />} />
          <Route path="/ai-guide" element={<Navigate to="/posts/ai-applications" replace />} />
          <Route path="/ai" element={<Navigate to="/reel/outreach-setup" replace />} />
          <Route path="*" element={<Portfolio />} />
        </Routes>
      </div>
      <FloatingContact profile={profile} />
    </BrowserRouter>
  )
}
