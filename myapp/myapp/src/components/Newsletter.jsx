export default function Newsletter() {
  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <h2>Stay <span className="highlight">Connected</span></h2>
        <p>Subscribe for updates on our causes and impact stories</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Your Email Address" required />
          <button type="submit" className="btn subscribe-btn">Subscribe</button>
        </form>
      </div>
    </section>
  );
}