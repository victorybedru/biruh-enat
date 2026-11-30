import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import Learn from './pages/Learn'
import Ask from './pages/Ask'
import CheckIn from './pages/CheckIn'
import Community from './pages/Community'
import Help from './pages/Help'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/ask" element={<Ask />} />
        <Route path="/checkin" element={<CheckIn />} />
        <Route path="/community" element={<Community />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App