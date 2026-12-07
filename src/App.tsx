import { Navigate, Route, Routes } from 'react-router-dom'
import Start from './pages/Start'
import Notes from './pages/Notes'

export default function App() {
  return (
    <div className="shell">
      <header className="top">
        <span className="logo">TeamNotes</span>
        <span className="tag">demo app</span>
      </header>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
