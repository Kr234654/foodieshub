function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo">Foodies <span>Hub</span></div>
          <p className="footer-tagline">Authentic flavors crafted with love and tradition. A dining experience like no other.</p>
          <div className="footer-socials">
            <div className="social-icon">f</div>
            <div className="social-icon">in</div>
            <div className="social-icon">tw</div>
            <div className="social-icon">yt</div>
          </div>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Our Menu</li>
            <li>Gallery</li>
            <li>Reservations</li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Opening Hours</h4>
          <ul>
            <li>Mon – Thu: 12pm – 10pm</li>
            <li>Fri – Sat: 12pm – 11pm</li>
            <li>Sunday: 1pm – 10pm</li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Contact</h4>
          <ul>
            <li>📍 Varanasi, UP, India</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@foodieshub.com</li>
            <li>🌐 www.foodieshub.com</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 FoodiesHub. Made with ❤️ by <strong>Kajal Rani</strong></p>
        <p className="footer-sub">Built using React.js · HTML5 · CSS3</p>
      </div>
    </footer>
  );
}
export default Footer;
