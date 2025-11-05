import { useState } from 'react'
import './styles.css'
import { Routes, Route } from 'react-router-dom'
import FrontPage from './LoadingPage/FrontPage.jsx'
import About from './MainPage/AboutPage.jsx'
import Navbar from './MainPage/Navbar.jsx'
function App() {
  document.title = 'Kai Quach | Portfolio'
  return (
    <>
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<FrontPage />} />
        <Route path="/About" element={<About />} />
        {/* <Route path="/projects" element={<ProjectsPage />} /> */}
      </Routes>
      </div>
    </>
  )
}

export default App
