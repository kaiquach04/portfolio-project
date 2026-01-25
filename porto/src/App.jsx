import { useState } from 'react'
import './css/styles.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import FrontPage from './LoadingPage/FrontPage.jsx'
import About from './MainPage/AboutPage.jsx'
import Navbar from './assets/Navbar.jsx'
import Footer from './assets/Footer.jsx'
import ProjectsPage from './MainPage/ProjectsPage.jsx'
import ProjectOverlay from './MainPage/ProjectOverlay.jsx';
import ExperiencePage from './MainPage/ExperiencePage.jsx';
import EducationPage from './MainPage/EducationPage.jsx';

function App() {
  document.title = 'Kai Quach | Software Engineer'
  const [showNavbar, setShowNavbar] = useState(false);
  const location = useLocation();
  const shouldShowNavbar = location.pathname !== '/' || showNavbar;
  const backgroundLocation = location.state && location.state.backgroundLocation;

  return (
    <>
    {shouldShowNavbar && <Navbar />}
    <div className="app-container">
      <Routes location = {backgroundLocation || location}>
        <Route path="/" element={<FrontPage onNavbarToggle={setShowNavbar} />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectOverlay />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/education" element={<EducationPage/>} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/projects/:slug" element={<ProjectOverlay /> } />
        </Routes>
      )}
      </div>
      {shouldShowNavbar && <Footer />}
    </>
  )
}

export default App
