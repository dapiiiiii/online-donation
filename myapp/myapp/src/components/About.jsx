import { useEffect, useState } from 'react';
import { FaShieldAlt, FaPercentage, FaGlobe } from 'react-icons/fa';

export default function About() {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('language') || 'en';
    setLanguage(saved);
  }, []);

  const t = {
    en: {
      title: 'About GiveHope',
      desc1: 'GiveHope is a global crowdfunding community dedicated to transforming lives and communities.',
      desc2: 'We connect donors with vetted nonprofits and ensure your contributions create change.',
      features: [
        { icon: <FaShieldAlt />, title: '100% Secure', desc: 'Your donations are protected with bank-level security.' },
        { icon: <FaPercentage />, title: 'Low Fees', desc: 'We keep fees low to maximize your impact.' },
        { icon: <FaGlobe />, title: 'Global Reach', desc: 'Support causes in over 40 countries.' }
      ]
    },
    am: {
      title: 'ስለ GiveHope',
      desc1: 'GiveHope ህይወቶችን ለማሻሻል የተሰማሩ ህዝቦችን የሚያካትት ዓለም አቀፍ የህብረት መስጫ ነው።',
      desc2: 'ከአዋቂ ድርጅቶች ጋር ይገናኛሉ እና የእርስዎ ድጋፍ አስተዋይ ለውጥ ይፈጥራል።',
      features: [
        { icon: <FaShieldAlt />, title: 'ፐርሰናል ደህንነት', desc: 'የእርስዎ ድጋፍ ከፍ ደህንነት አለው።' },
        { icon: <FaPercentage />, title: 'ዝቅተኛ ክፍያዎች', desc: 'ለማበረታታት ክፍያዎችን ቀንሰናል።' },
        { icon: <FaGlobe />, title: 'ዓለም አቀፍ ድርድር', desc: 'በከፍተኛ አገሮች ላይ ያገለግላል።' }
      ]
    }
  };

  const data = t[language];

  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <h2>{data.title}</h2>
        <p>{data.desc1}</p>
        <p>{data.desc2}</p>
        <div className="about-features">
          {data.features.map((f, idx) => (
            <div className="feature" key={idx}>
              <div className="feature-icon">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
          alt="Team working"
          loading="lazy"
        />
      </div>
    </section>
  );
}
