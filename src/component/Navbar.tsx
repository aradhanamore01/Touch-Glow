// Navbar.tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [isOpen]);

  return (
    <nav className="navbar">
      <div className="logo">Unisex Salon</div>
      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <Link to="/" onClick={() => setIsOpen(false)}><li>Home</li></Link>
        <Link to="/services" onClick={() => setIsOpen(false)}><li>Services</li></Link>
        <Link to="/gallery" onClick={() => setIsOpen(false)}><li>Gallery</li></Link>
        <Link to="/about" onClick={() => setIsOpen(false)}><li>About</li></Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}><li>Contact</li></Link>
      </ul>
    </nav>
  );
};
