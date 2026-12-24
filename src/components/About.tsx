function About() {
  return (
    <section className="about-section">
      <div className="about-img-wrap">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=700&q=80"
          alt="Our kitchen"
          className="about-img"
          onError={(e) => { e.currentTarget.style.background='#252018'; e.currentTarget.removeAttribute('src'); }}
        />
        <div className="about-badge">
          <div className="about-badge-num">15+</div>
          <div className="about-badge-text">Years of Flavour</div>
        </div>
      </div>
      <div className="about-text">
        <span className="section-label">Our Story</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px,3vw,44px)", color: "var(--cream)", marginBottom: "16px", lineHeight: 1.2 }}>
          Crafted with <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Passion</em>,<br />Served with Love
        </h2>
        <div className="divider"></div>
        <p>FoodiesHub was born from a simple dream — to bring the warmth and soul of Indian home cooking to every table. Our recipes have been passed down through generations, each dish a story of culture, heritage, and heart.</p>
        <p>We source only the finest spices and ingredients locally, ensuring every meal is as fresh as it is flavorful. From signature biryanis to slow-cooked curries, every dish is made with love.</p>
        <div className="about-stats">
          <div className="stat-box">
            <div className="stat-num">50+</div>
            <div className="stat-label">Menu Items</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">10k+</div>
            <div className="stat-label">Happy Guests</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">4.9★</div>
            <div className="stat-label">Avg Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
