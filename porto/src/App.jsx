import { useState } from 'react'
import './css/styles.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import FrontPage from './LoadingPage/FrontPage.jsx'
import About from './MainPage/AboutPage.jsx'
import Navbar from './MainPage/Navbar.jsx'
import ProjectsPage from './MainPage/ProjectsPage.jsx'

function App() {
  document.title = 'Kai Quach | Portfolio'
  const [showNavbar, setShowNavbar] = useState(false);
  const location = useLocation();
  const shouldShowNavbar = location.pathname !== '/' || showNavbar;


  return (
    <>
    {shouldShowNavbar && <Navbar />}
    <div className="app-container">
      <Routes>
        <Route path="/" element={<FrontPage onNavbarToggle={setShowNavbar} />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
      </div>
    </>
  )
}

export default App
