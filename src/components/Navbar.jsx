// src/components/Navbar.jsx
import logo from '../assets/indibreed-logo.png';

export default function Navbar({ onMenuClick }) {
  return (
    <div className="navbar dark">
      <img src={logo} alt="IndiBreed Logo" className="logo" />
      <button className="hamburger" onClick={onMenuClick}>
        ☰
      </button>
    </div>
  );
}