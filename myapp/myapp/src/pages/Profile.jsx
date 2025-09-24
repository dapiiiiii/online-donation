import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './userheader';
import bgImage from './profilebk.jpg'; // ✅ Check: file must be in src/pages/

const Profile = () => {
  const [userEmail, setUserEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem('lang') || 'en');
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        setStatusMessage(language === 'en' ? 'Welcome to your profile!' : 'እንኳን ደህና መጡ!');
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate, language]);

  const bgStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    padding: '40px',
    color: darkMode ? '#fff' : '#000',
  };

  const overlayStyle = {
    backgroundColor: darkMode ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.6)',
    borderRadius: '20px',
    padding: '40px',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  };

  const leftStyle = {
    flex: '1 1 48%',
  };

  const rightStyle = {
    flex: '1 1 48%',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  };

  const buttonStyle = {
    padding: '16px',
    fontWeight: 'bold',
    fontSize: '16px',
    borderRadius: '8px',
    width: '100%',
  };

  return (
    <div style={bgStyle}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
      />
      <div style={overlayStyle}>
        <div style={leftStyle}>
          <h4 className="fw-bold mb-3" style={{ fontSize: '1.5rem' }}>
            Hello, {userEmail}
          </h4>
          <h4>{statusMessage}</h4>
          <p className="fs-4 mt-4">
            <strong>
              {language === 'en'
                ? "Let's begin your fundraising journey!"
                : 'የእርስዎን የተርፎ ጉዞ እንጀምር!'}
            </strong>
            <br />
            {language === 'en'
              ? 'We’re here to guide you every step of the way.'
              : 'በእያንዳንዱ እርምጃዎ እናመራዎታለን።'}
          </p>
        </div>
        <div style={rightStyle}>
          <a href="/donatemoney">
            <button className="btn btn-warning" style={buttonStyle}>
              {language === 'en' ? 'Want To Donate Money' : 'money'}
            </button>
          </a>
          <a href="/info">
            <button className="btn btn-success" style={buttonStyle}>
              {language === 'en'
                ? 'Where you would like to help, donate, volunteer'
                : 'የሚፈልጉትን መርዳት፣ መስጠት፣ በበጎ ፈቃድ መሳተፍ'}
            </button>
          </a>
          <a href="/donation-history">
            <button className="btn btn-warning" style={buttonStyle}>
              {language === 'en' ? 'Your History' : 'ታሪክዎ'}
            </button>
          </a>
          <a href="/servicepage">
            <button className="btn btn-primary" style={buttonStyle}>
              {language === 'en'
                ? 'Would you like to give service?'
                : 'አገልግሎት ማቅረብ ይፈልጋሉ?'}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Profile;
