import { useState, useEffect } from 'react';
import { FaHandsHelping } from 'react-icons/fa';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('language') || 'en';
    setLanguage(storedLang);
  }, []);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    window.location.reload(); // Optional: reload to trigger update on all pages
  };

  return (
    <header className="bg-light shadow-sm sticky-top">
      <nav className="container d-flex justify-content-between align-items-center p-3">
        {/* Logo */}
        <div className="logo d-flex align-items-center gap-2">
          <FaHandsHelping size={24} />
          <span className="fw-bold fs-4">GiveHope</span>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links d-none d-md-flex gap-4 list-unstyled mb-0`}>
          <li><a className="nav-link" href="#home">{language === 'en' ? 'Home' : 'መነሻ'}</a></li>
          <li><a className="nav-link" href="#causes">{language === 'en' ? 'Causes' : 'ምክንያቶች'}</a></li>
          <li><a className="nav-link" href="#about">{language === 'en' ? 'About' : 'ስለ እኛ'}</a></li>
          <li><a className="nav-link" href="#testimonials">{language === 'en' ? 'Impact' : 'ተፅእኖ'}</a></li>
          <li><a className="nav-link" href="#contact">{language === 'en' ? 'Contact' : 'መገናኘት'}</a></li>
        </ul>

        {/* Actions: Login, Register, Language */}
        <div className="d-flex align-items-center gap-2">
          <a href="/login"><button className="btn btn-outline-primary btn-sm">{language === 'en' ? 'Login' : 'ግባ'}</button></a>
          <a href="/signup"><button className="btn btn-primary btn-sm">{language === 'en' ? 'Register' : 'መመዝገብ'}</button></a>

          {/* Language Buttons */}
          <div className="ms-2">
            <button
              className={`btn btn-sm me-1 ${language === 'en' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
            <button
              className={`btn btn-sm ${language === 'am' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => changeLanguage('am')}
            >
              አማ
            </button>
          </div>
        </div>

        {/* Hamburger menu (Mobile) */}
        <div
          className={`hamburger d-md-none ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ cursor: 'pointer' }}
        >
          <div className="line" style={{ width: '25px', height: '3px', backgroundColor: 'black', margin: '4px 0' }}></div>
          <div className="line" style={{ width: '25px', height: '3px', backgroundColor: 'black', margin: '4px 0' }}></div>
          <div className="line" style={{ width: '25px', height: '3px', backgroundColor: 'black', margin: '4px 0' }}></div>
        </div>
      </nav>

      {/* Mobile Nav Dropdown */}
      {menuOpen && (
        <div className="d-md-none bg-white border-top p-3">
          <ul className="list-unstyled">
            <li><a className="nav-link" href="#home">{language === 'en' ? 'Home' : 'መነሻ'}</a></li>
            <li><a className="nav-link" href="#causes">{language === 'en' ? 'Causes' : 'ምክንያቶች'}</a></li>
            <li><a className="nav-link" href="#about">{language === 'en' ? 'About' : 'ስለ እኛ'}</a></li>
            <li><a className="nav-link" href="#testimonials">{language === 'en' ? 'Impact' : 'ተፅእኖ'}</a></li>
            <li><a className="nav-link" href="#contact">{language === 'en' ? 'Contact' : 'መገናኘት'}</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
