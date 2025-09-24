import { FaFacebookF, FaTwitter, FaShareAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Causes({ onDonate }) {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
  }, []);

  const content = {
    en: {
      heading: 'Featured Causes',
      description: 'Browse through our current campaigns and find a cause that resonates with you.',
      donate: 'Donate',
      funded: 'funded',
      raisedOf: 'raised of',
      viewAll: 'View All Causes',
      causes: [
        {
          title: "Barkot",
          category: "Organization",
          description: "HopeBridge Charity Association is a non-profit organization dedicated to bringing lasting change to underserved communities through compassion and action.",
          image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
          progress: 65,
          raised: 32500,
          goal: 50000
        },
        {
          title: "Generous Hearts",
          category: "Charity",
          description: "Generous Hearts is a compassionate, community-driven charity association committed to changing lives through the power of giving",
          image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
          progress: 42,
          raised: 21000,
          goal: 50000
        },
        {
          title: "Family Humanitary association",
          category: "...",
          description: "Coming soon....",
          image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b",
          progress: 78,
          raised: 39000,
          goal: 50000
        }
      ]
    },
    am: {
      heading: 'የተለዩ የልገሳ ፕሮጀክቶች',
      description: 'ከአሁኑ የልገሳ ዘመቻዎቻችን ውስጥ ያስሱ እና የሚያነቃችሁ የልገሳ ፕሮጀክት ይምረጡ።',
      donate: 'ይለግሱ',
      funded: 'ተሟልቷል',
      raisedOf: 'ተሰብሷል ከ',
      viewAll: 'ሁሉንም የልገሳ ፕሮጀክቶች ይመልከቱ',
      causes: [
        {
          title: "ባርኮት",
          category: "ድርጅት",
          description: "ባርኮት በጎ አድራጎት ማህበር ያልተደራረቡ ማህበረሰቦችን በርኅራኄ እና ተግባራዊ እርምጃ ወደ ዘላቂ ለውጥ �ማምጣት የተሰማራ ማህበር ነው።",
          image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
          progress: 65,
          raised: 32500,
          goal: 50000
        },
        {
          title: "ለጋስ",
          category: "በጎ አድራጎት",
          description: "ለጋስ በማህበረሰብ የሚመራ በጎ አድራጎት ማህበር ሲሆን የልገሳ ኃይል በመጠቀም ሕይወት ለመቀየር የተሰማራ ነው።",
          image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
          progress: 42,
          raised: 21000,
          goal: 50000
        },
        {
          title: "የቤተሰብ ሰብዓዊ እርዳታ ማህበር",
          category: "...",
          description: "በቅርቡ ....",
          image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b",
          progress: 78,
          raised: 39000,
          goal: 50000
        }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="causes" className="causes-section">
      <div className="section-header">
        <h2>{t.heading}</h2>
        <p>{t.description}</p>
      </div>
      <div className="causes-container">
        {t.causes.map((cause, index) => (
          <div key={index} className="cause-card">
            <div className="cause-image">
              <img src={cause.image} alt={cause.title} />
              <div className="category-tag">{cause.category}</div>
            </div>
            <div className="cause-details">
              <h3>{cause.title}</h3>
              <p>{cause.description}</p>
              <div className="progress-container">
                <div className="progress-bar" style={{ width: `${cause.progress}%` }}></div>
                <div className="progress-info">
                  <span>{cause.progress}% {t.funded}</span>
                  <span>${cause.raised.toLocaleString()} {t.raisedOf} ${cause.goal.toLocaleString()}</span>
                </div>
              </div>
              <div className="cause-footer">
                <button className="btn donate-btn" onClick={onDonate}>{t.donate}</button>
                <div className="social-share">
                  <button><FaFacebookF /></button>
                  <button><FaTwitter /></button>
                  <button><FaShareAlt /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn view-all-btn" onClick={() => alert('More causes coming soon')}>
        {t.viewAll}
      </button>
    </section>
  );
}