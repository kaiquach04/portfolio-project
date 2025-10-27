import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import FrontPage from './FrontPage/FrontPage.jsx'
function App() {
  document.title = 'Kai Q - Portfolio'

  return (
    <>
    <div className="app-container">
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<FrontPage />} />

      {/* Include routes for other pages */}
        {/* <Route path="/projects" element={<ProjectsPage />} /> */}
      </Routes>
      </div>
    </>
  )
}

export default App
