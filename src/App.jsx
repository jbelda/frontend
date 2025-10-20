import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Landing, Login, Register, Dashboard, Recargar } from './pages'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/recargar" element={<Recargar />} />
      </Routes>
    </Router>
  )
}

export default App
