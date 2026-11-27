import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">QUALITY COTTON MANUFACTURING</p>

        <h1>
          Quality Cotton.
          <br />
          Reliable Yarn.
          <br />
          Strong Partnerships.
        </h1>

        <p className="hero-description">
          Delivering quality cotton products with reliable supply, trusted
          manufacturing, and lasting business relationships.
        </p>

        <div className="hero-buttons">
          <a href="#products" className="primary-button">
            Explore Products
          </a>

          <Link to="/admin/login" className="secondary-button">
            Admin Login
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
