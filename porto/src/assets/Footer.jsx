import React from 'react';
import { Github, Linkedin, Instagram, Mail, Phone } from "lucide-react";
import '../css/Footer.css';
import '../css/Navbar.css';
import DigitalClock from './DigitalClock';
function Footer () {
  const logo = "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/smileidrew.png"
  return (
    <footer className="footer">
      <div className="container-max-width">
        <div className="navbar-inner">
          {/* Left: Logo */}
          <div className="footer-logo">
            <img src={logo} alt="logo" />   
          </div>

          {/* Center: Name & Copyright */}
          <div className="footer-center">
            <span className="footer-name">KAI QUACH</span>
            
            <div className="footer-trademark"> 
              <DigitalClock />
              <span> © 2026 </span>
            </div>
          </div>

          {/* Right: Social Icons */}
          <div className="navbar-socials">
            <a href="https://github.com/kaiquach04" target="_blank" className="social-link git">
              <Github size={25} />
            </a>
            <a href="https://linkedin.com/in/kai-quach" target="_blank" className="social-link linked">
              <Linkedin size={25} />
            </a>
            <a href="https://instagram.com/kaiquach_" target="_blank" className="social-link insta">
              <Instagram size={25} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;