// src/components/Sidebar.jsx

import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) {
  const sidebarClass = isOpen ? 'sidebar open' : 'sidebar';

  return (
    <div className={sidebarClass}>
      <button className="close-btn" onClick={onClose}>
        X
      </button>
      <h2>Menu</h2>
      <div className="sidebar-menu">
        <Link to="/" onClick={onClose}>
          <button className="menu-btn">Back to Home</button>
        </Link>
        <Link to="/upload" onClick={onClose}>
          <button className="menu-btn">Upload Image</button>
        </Link>
        {/* Add this new link */}
        <Link to="/species" onClick={onClose}>
          <button className="menu-btn">Species</button>
        </Link>
      </div>
    </div>
  );
}