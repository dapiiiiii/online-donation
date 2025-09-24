import { useState, useEffect } from 'react';
import Counter from './Counter';
import p1 from './hand shake.jpg';

export default function Hero({ onDonate }) {
  const images = [p1];
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');

  useEffect(() => {
    const handleStorage = () => {
      setLanguage(localStorage.getItem('language') || 'en');
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const content = {
    en: {
      title: 'Small Actions Lead to',
      highlight: 'Big Changes',
      description:
        "Our online donation platform connects generous donors with individuals and communities in need. Whether you're giving clothes, food, books, or supplies, your contributions make a real difference.",
      donateBtn: 'Donate Now',
      learnMoreBtn: 'Learn More',
      orgTitle: 'Organizations',
      organizations: [
        {
          name: 'Barkot Humanitarian Association',
          description: 'Barkot Humanitarian Association was founded on 7 January 2010...',
          donations: 4350,
          projects: 28,
        },
        {
          name: 'Generous  Charity Association',
          description: 'Generous  Charity Association was founded in 1999...',
          donations: 2120,
          projects: 12,
        },
      ],
    },
    am: {
      title: 'ትንሽ ድርጊቶች ወደ',
      highlight: 'ትልቅ ለውጥ ይመራሉ',
      description:
        'የእኛ የመስመር ላይ የልገሳ መድረክ ለጋስ ሰጪዎችን ከሚያስፈልጋቸው ግለሰቦች እና ማህበረሰቦች ጋር ያገናኛል። ልብሶች፣ ምግብ፣ መጻሕፍት ወይም ሌሎች እቃዎችን ቢሰጡም፣ እርዳታዎትዎ እውነተኛ ለውጥ ያስከትላል።',
      donateBtn: 'አሁን ይለግሱ',
      learnMoreBtn: 'ተጨማሪ ይወቁ',
      orgTitle: 'ድርጅቶች',
      organizations: [
        {
          name: 'ባርኮት ሰብዓዊ እርዳታ ማህበር',
          description: 'ባርኮት ሰብዓዊ እርዳታ ማህበር በጥር ፯ ቀን ፳፻፫ ዓ.ም. ተመሠረተ...',
          donations: 4350,
          projects: 28,
        },
        {
          name: 'ለጋስ በጎ አድራጎት ማህበር',
          description: 'ለጋስ በጎ አድራጎት ማህበር በ፲፱፻፹፱ ዓ.ም. ተመሠረተ...',
          donations: 2120,
          projects: 12,
        },
      ],
    },
  };

  const t = content[language];

  return (
    <section className="container py-5">
      {/* Hero Top Section - TEXT LEFT, IMAGE RIGHT */}
      <div className="row align-items-center mb-5">
        {/* Text First */}
        <div className="col-md-6 text-md-start text-center">
          <h1 className="display-5 fw-bold">
            {t.title} <br />
            <span className="text-primary">{t.highlight}</span>
          </h1>
          <p className="lead" style={{ maxWidth: '700px' }}>
            {t.description}
          </p>

          <div className="d-flex gap-3 mt-3 flex-wrap justify-content-md-start justify-content-center">
            <a href="/login">
              <button className="btn btn-success" onClick={onDonate}>{t.donateBtn}</button>
            </a>
            <button className="btn btn-outline-secondary">{t.learnMoreBtn}</button>
          </div>

          <div className="d-flex gap-4 mt-4 flex-wrap justify-content-md-start justify-content-center">
            <Counter target={12500} label={language === 'en' ? 'Donations' : 'ልገሳዎች'} />
            <Counter target={350} label={language === 'en' ? 'Projects' : 'ፕሮጀክቶች'} />
            <Counter target={42} label={language === 'en' ? 'Countries' : 'አገሮች'} />
          </div>
        </div>

        {/* Image Second */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src={images[0]}
            alt="Donation"
            className="img-fluid rounded shadow"
            style={{ height: '100%', maxHeight: '400px', objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Organization Section */}
      <h3 className="text-center text-primary mb-4">{t.orgTitle}</h3>
      <div className="row">
        {t.organizations.map((org, idx) => (
          <div className="col-md-6 mb-4" key={idx}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold text-success">{org.name}</h5>
                <p className="card-text text-muted" style={{ fontSize: '0.95rem' }}>{org.description}</p>
                <p><strong>{language === 'en' ? 'Donations:' : 'ልገሳዎች:'}</strong> {org.donations}</p>
                <p><strong>{language === 'en' ? 'Projects:' : 'ፕሮጀክቶች:'}</strong> {org.projects}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Donate Button */}
      <div className="text-center mt-5">
        <a href="/login">
          <button className="btn btn-lg btn-success" onClick={onDonate}>
            {t.donateBtn}
          </button>
        </a>
      </div>
    </section>
  );
}