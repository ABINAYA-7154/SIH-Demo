// src/App.jsx

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all your page components
import Landing from './pages/Landing';
import UploadPage from './pages/UploadPage';
import SpeciesPage from './pages/SpeciesPage'; 

// Import your shared components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Import your main stylesheet
import './index.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      
      {/* Define the routes for your application pages */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/species" element={<SpeciesPage />} />
      </Routes>
    </>
  );
}

export default App;