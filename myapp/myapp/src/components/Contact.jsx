import { useRef, useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.sendForm(
      'service_06z7q04',         // Your service ID
      'template_cwaosyj',        // Your template ID
      form.current,
      'i0WQIMhMOb6z-j_ax'        // Your public key
    )
    .then((result) => {
      console.log('Email sent:', result.text);
      setIsSent(true);
      form.current.reset();
      setTimeout(() => setIsSent(false), 5000);
    }, (error) => {
      console.error('Email error:', error.text);
      alert('❌ Failed to send message. Please check the console and try again.');
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <h2>Get in <span className="highlight">Touch</span></h2>
        <p>Have questions or want to partner with us? We'd love to hear from you.</p>
        
        <form ref={form} className="contact-form" onSubmit={sendEmail}>
          <div className="form-group">
            <input 
              type="text" 
              name="user_name" 
              placeholder="Your Name" 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              type="email" 
              name="user_email" 
              placeholder="Your Email" 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              type="text" 
              name="subject" 
              placeholder="Subject" 
              required 
            />
          </div>
          <div className="form-group">
            <textarea 
              name="message" 
              placeholder="Your Message" 
              rows="5" 
              required
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="btn submit-btn"
            disabled={isSending}
          >
            {isSending ? 'Sending...' : (
              <>
                <FaPaperPlane style={{ marginRight: '8px' }} />
                Send Message
              </>
            )}
          </button>
          {isSent && (
            <div className="success-message">
              ✅ Message sent successfully! We'll get back to you soon.
            </div>
          )}
        </form>
      </div>
      
      <div className="contact-info">
        <div className="info-card">
          <FaMapMarkerAlt />
          <h4>Our Location</h4>
          <p>123 Charity Street, Hope City, HC 12345</p>
        </div>
        <div className="info-card">
          <FaPhoneAlt />
          <h4>Call Us</h4>
          <p>+251 98 797 0632</p>
        </div>
        <div className="info-card">
          <FaEnvelope />
          <h4>Email Us</h4>
          <p>eyobeyoba926@gmail.com</p>
        </div>
        <div className="info-card">
          <FaClock />
          <h4>Working Hours</h4>
          <p>Monday - Friday: 9AM - 6PM</p>
        </div>
      </div>
    </section>
  );
}