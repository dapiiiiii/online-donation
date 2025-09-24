import { useEffect, useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

export default function Testimonials() {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    setLanguage(localStorage.getItem('language') || 'en');
  }, []);

  const t = {
    en: {
      title: 'Our Impact',
      desc: 'Hear from people whose lives have been transformed through your generosity.',
      list: [
        {
          quote: "Thanks to the education fund, I was able to complete my studies.",
          author: "Sarah K.", 
          role: "Scholarship Recipient",
          image: "https://randomuser.me/api/portraits/women/32.jpg"
        },
        {
          quote: "The health center built by your donations saved my child's life.",
          author: "Alemnesh T.", 
          role: "Mother",
          image: "https://randomuser.me/api/portraits/women/10.jpg"
        },
        {
          quote: "I received training and a microloan to start my own business.",
          author: "Dawit A.", 
          role: "Entrepreneur",
          image: "https://randomuser.me/api/portraits/men/22.jpg"
        },
        {
          quote: "The support during the drought kept our family from going hungry.",
          author: "Tigist H.", 
          role: "Beneficiary",
          image: "https://randomuser.me/api/portraits/women/15.jpg"
        }
      ]
    },
    am: {
      title: 'የእኛ ተፅእኖ',
      desc: 'በእርስዎ የተሰጠው እገዛ ህይወታቸውን ያሻሽሉትን ሰዎችን ያድምጡ።',
      list: [
        {
          quote: "የትምህርት ፈንድ ምክንያት የማስተማሪያዬን ትምህርት አቀረብኩ።",
          author: "ሳራ ኬ.", 
          role: "ተማሪ",
          image: "https://randomuser.me/api/portraits/women/32.jpg"
        },
 
        {
          quote: "በእርስዎ እገዛ የተገነባው የጤና ማዕከል የልጄን �ይወት አዳነ።",
          author: "አለምነሽ ተ.", 
          role: "እናት",
          image: "https://randomuser.me/api/portraits/women/10.jpg"
        },
        {
          quote: "ስልጠና እና አነስተኛ ብድር ተሰጥቶኛል የራሴን ንግድ ለመጀመር።",
          author: "ዳዊት አ.", 
          role: "ንግድ ሰው",
          image: "https://randomuser.me/api/portraits/men/22.jpg"
        },
        {
          quote: "በድርቅ ወቅት የተሰጠን ድጋፍ ቤተሰቦቻችን ከረሀብ እንዳንሞት አደረገ።",
          author: "ጥግስት ሀ.", 
          role: "ተጠቃሚ",
          image: "https://randomuser.me/api/portraits/women/15.jpg"
        }
      ]
    }
  };

  const data = t[language];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="section-header">
        <h2>{data.title}</h2>
        <p>{data.desc}</p>
      </div>
      <div className="testimonials-container">
        {data.list.map((item, idx) => (
          <div key={idx} className="testimonial-card">
            <div className="testimonial-content">
              <div className="quote-icon"><FaQuoteLeft /></div>
              <blockquote className="testimonial-text">
                <p>{item.quote}</p>
              </blockquote>
              <div className="testimonial-author">
                <img 
                  src={item.image} 
                  alt={item.author} 
                  width="50" 
                  height="50" 
                  className="testimonial-avatar"
                />
                <div className="author-info">
                  <h4>{item.author}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}