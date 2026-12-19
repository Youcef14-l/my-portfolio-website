import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Portfolio from './components/Portfolio.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {/* Vercel Analytics only runs in the production build */}
      {import.meta.env.PROD && <Analytics />}
    </BrowserRouter>
  )
}
