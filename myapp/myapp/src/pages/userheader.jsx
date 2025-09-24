// src/components/Header.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { FaCog } from 'react-icons/fa';

const Header = ({ darkMode, setDarkMode, language, setLanguage }) => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const logoutUser = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'am' : 'en';
    localStorage.setItem('lang', newLang);
    setLanguage(newLang);
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="fw-bold">User Profile</h2>
      <div className="d-flex gap-2 align-items-center">
        <button className="btn btn-outline-success" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
        </button>
        <button className="btn btn-outline-secondary" onClick={toggleLanguage}>
          {language === 'en' ? 'አማርኛ' : 'English'}
        </button>
        <div className="dropdown">
          <button
            className="btn btn-outline-primary dropdown-toggle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <FaCog className="me-1" /> Menu
          </button>
          <ul
            className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}
            style={{ right: 0, left: 'auto' }}
          >
           <li>
              <button className="dropdown-item" onClick={() => navigate('/profile')}>
                {language === 'en' ? 'profile' : 'profile'}
              </button>
            </li>
            <li>
              <button className="dropdown-item" onClick={() => navigate('/setting')}>
                {language === 'en' ? 'Settings' : 'ማስተካከያ'}
              </button>
            </li>
            <li>
              <button className="dropdown-item text-danger" onClick={logoutUser}>
                {language === 'en' ? 'Logout' : 'ውጣ'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
