import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import FrontPage from './FrontPage/FrontPage.jsx'
import About from './FrontPage/AboutPage.jsx'
function App() {
  document.title = 'Kai Quach | Portfolio'

  return (
    <>
    <div className="app-container">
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
