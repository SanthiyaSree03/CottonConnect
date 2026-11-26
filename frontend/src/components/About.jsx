function About() {
  return (
    <section className="about section" id="about">
      <div className="about-content">
        <p className="section-label">ABOUT OUR MILL</p>

        <h2>Building Quality Through Every Fibre</h2>

        <p>
          CottonConnect is a cotton mill business platform focused on providing
          quality cotton products to textile businesses.
        </p>

        <p>
          We believe in consistent quality, dependable supply, transparent
          business practices, and strong customer relationships.
        </p>

        <a href="#products" className="text-button">
          Discover Our Products →
        </a>
      </div>

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=80"
          alt="Cotton field"
        />
      </div>
    </section>
  );
}

export default About;
