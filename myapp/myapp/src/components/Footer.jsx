import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube,
  FaHandsHelping,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
  FaCcApplePay
} from 'react-icons/fa';

export default function Footer() {
  const footerLinks = [
    {
      title: "Quick Links",
      items: [
        { text: "Home", href: "#home" },
        { text: "Causes", href: "#causes" },
        { text: "About Us", href: "#about" },
        { text: "Impact", href: "#testimonials" },
        { text: "Contact", href: "#contact" }
      ]
    },
    {
      title: "Causes",
      items: [
        { text: "Education", href: "#" },
        { text: "Health", href: "#" },
        { text: "Hunger", href: "#" },
        { text: "Environment", href: "#" },
        { text: "Disaster Relief", href: "#" }
      ]
    },
    {
      title: "Support",
      items: [
        { text: "FAQ", href: "#" },
        { text: "Privacy Policy", href: "#" },
        { text: "Terms of Service", href: "#" },
        { text: "Donor Rights", href: "#" },
        { text: "Financials", href: "#" }
      ]
    }
  ];

  return (
    <footer>
      <div className="footer-content">
        <div className="footer-col">
          <div className="logo">
            <FaHandsHelping />
            <span>GiveHope</span>
          </div>
          <p>Empowering communities through collective giving since 2010.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        {footerLinks.map((column, index) => (
          <div key={index} className="footer-col">
            <h4>{column.title}</h4>
            <ul>
              {column.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <a href={item.href}>{item.text}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} GiveHope. All rights reserved.</p>
        <div className="payment-methods">
          <FaCcVisa aria-label="Visa" />
          <FaCcMastercard aria-label="Mastercard" />
          <FaCcAmex aria-label="American Express" />
          <FaCcPaypal aria-label="PayPal" />
          <FaCcApplePay aria-label="Apple Pay" />
        </div>
      </div>
    </footer>
  );
}