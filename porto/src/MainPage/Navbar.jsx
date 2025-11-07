import React, { useMemo, useState } from "react";
import { Menu, X, Github, Linkedin, Instagram } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const buttonColors = [
  { border: "#D9C8AC", text: "#D9C8AC" },
  { border: "#D9C8AC", text: "#D9C8AC" },
  { border: "#D9C8AC", text: "#D9C8AC" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [hoveredItem = "/about", setHoveredItem] = useState("/about");
  const location = useLocation();
  const nav = useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Experience", href: "/experience" }
    ],
    []
  );

  const navWithAccents = nav.map((item, idx) => {
    const colorIndex = idx % buttonColors.length;
    return {
      ...item,
      colorIndex,
      isActive: location.pathname === item.href && !hoveredItem,
      isHovered: hoveredItem === item.href,
    };
  });

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Left: Logo */}
          <Link to="/about" className="navbar-logo" aria-label="Kai Q">
            <span className="logo-text">KQ</span>
          </Link>

          {/* Center: Nav Links */}
          <nav 
            className="navbar-links"
            onMouseLeave={() => setHoveredItem(null)}
          >
            {navWithAccents.map((n) => {
              const isHighlighted = n.isHovered || n.isActive;
              const colors = buttonColors[n.colorIndex];
              
              return (
                <Link
                  key={n.href}
                  to={n.href}
                  onMouseEnter={() => setHoveredItem(n.href)}
                  className="nav-link"
                  style={{
                    borderColor: isHighlighted ? colors.border : '#6F7E6B',
                    color: isHighlighted ? colors.text : '#E9DBC4'
                  }}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Social Icons */}
          <div className="navbar-socials">
            <a href="https://github.com/kaiquach04" target="_blank" rel="noreferrer" className="social-link git">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/kai-quach" target="_blank" rel="noreferrer" className="social-link linked">
              <Linkedin size={20} />
            </a>
            <a href="https://instagram.com/kaiquach_" target="_blank" rel="noreferrer" className="social-link insta">
              <Instagram size={20} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setOpen(!open)} className="mobile-menu-btn" aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {open && (
          <div className="mobile-nav" onMouseLeave={() => setHoveredItem(null)}>
            {navWithAccents.map((n) => {
              const isHighlighted = n.isHovered || n.isActive;
              const colors = buttonColors[n.colorIndex];
              
              return (
                <Link
                  key={n.href}
                  to={n.href}
                  onClick={() => setOpen(false)}
                  onMouseEnter={() => setHoveredItem(n.href)}
                  className="mobile-nav-link"
                  style={{
                    borderColor: isHighlighted ? colors.border : '#2b3240',
                    color: isHighlighted ? colors.text : '#9da5b4'
                  }}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;