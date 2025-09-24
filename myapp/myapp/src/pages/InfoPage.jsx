// src/pages/InfoPage.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './userheader';

// ✅ Import background image
import backgroundImage from './donate.jpg';

const InfoPage = () => {
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const navigate = useNavigate();

  const organizations = [
    {
      id: 'mk',
      name: language === 'am' ? 'ባርኮት ሰብዓዊ እርዳታ ማህበር' : 'Barkot Humanitarian Association',
      description: language === 'am'
        ? 'ባርኮት ሰብዓዊ እርዳታ ማህበር ከህብረት ጋር በመተባበር በተለያዩ እቃዎች መስጠት የተመለከተ የእርዳታ ስራ ይሰጣል።'
        : 'Barkot Humanitarian Association empowers people to make a difference through goods-based donations. We connect communities in need with donors like you.',
      redirectPage: 'donateitem',
    },
    {
      id: 'muy',
      name: language === 'am' ? 'ለጋስ በጎ አድራጎት ማህበር' : 'Generous  Charity Association',
      description: language === 'am'
        ? 'ለጋስ በጎ አድራጎት ማህበር ለድጋፍ አማካሪነት በአማርኛ እና በእንግሊዘኛ ይሰራል።'
        : 'Generous  Charity Association focuses on facilitating donations in both English and Amharic, enabling wider community support.',
      redirectPage: 'donateitem',
    },
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) navigate('/login');
    });
    return () => unsubscribe();
  }, [navigate]);

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        padding: '2rem',
      }}
    >
      {/* Transparent overlay for readability */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: '15px',
        padding: '2rem',
      }}>
        {/* Header */}
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          language={language}
          setLanguage={setLanguage}
        />

        <div className="row mt-4">
          {/* Organization List */}
          <div className="col-md-4 mb-4">
            <div className="list-group shadow-sm">
              {organizations.map((org) => (
                <button
                  key={org.id}
                  className={`list-group-item list-group-item-action ${selectedOrg?.id === org.id ? 'active' : ''}`}
                  onClick={() => setSelectedOrg(org)}
                  style={{
                    borderRadius: '10px',
                    marginBottom: '10px',
                    padding: '1rem',
                    fontWeight: '500',
                  }}
                >
                  {org.name}
                </button>
              ))}
            </div>
          </div>

          {/* Organization Details */}
          <div className="col-md-8">
            {selectedOrg ? (
              <div className="card shadow-sm p-4" style={{ borderRadius: '1rem' }}>
                <h4>{selectedOrg.name}</h4>
                <p>{selectedOrg.description}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate(`/${selectedOrg.redirectPage}?org=${selectedOrg.id}`)}
                >
                  {language === 'am' ? '➡ ወደ ቀጣይ ይሂዱ' : '➡ Proceed to Donate'}
                </button>
              </div>
            ) : (
              <div className="text-muted">
                {language === 'am' ? '← ድርጅት ይምረጡ' : '← Select an organization to view more details.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoPage;
