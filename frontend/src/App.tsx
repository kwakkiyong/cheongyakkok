import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AnnouncementDetailPage } from './pages/AnnouncementDetailPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/announcement/:id" element={<AnnouncementDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
