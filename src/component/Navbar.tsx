// Navbar.tsx
import React from "react";
import { Link } from "react-router-dom";

export const Navbar: React.FC = () => (
  <nav className="navbar">
    <div className="logo">Unisex Salon</div>
    <ul className="nav-links">
      <Link to="/"><li>Home</li></Link>
      <Link to="/services"><li>Services</li></Link>
      <Link to="/gallery"><li>Gallery</li></Link>
      <Link to="/about"><li>About</li></Link>
      <Link to="/contact"><li>Contact</li></Link>
    </ul>
  </nav>
);
