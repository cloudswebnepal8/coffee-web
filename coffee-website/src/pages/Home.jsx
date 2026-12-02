
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaPinterestP,
} from "react-icons/fa6";

function Home() {
  return (
    <section className="dera-home-hero">

      
      <div className="hero-overlay"></div>

      
      <div className="hero-socials">

        <a href="https://facebook.com"
          target="_blank" rel="noreferrer" aria-label="Facebook">
          <FaFacebookF />
        </a>

        <a href="https://instagram.com"
          target="_blank" rel="noreferrer" aria-label="Instagram">
          <FaInstagram />
        </a>

        <a href="https://x.com"
          target="_blank" rel="noreferrer" aria-label="X">
          <FaXTwitter />
        </a>

        <a href="https://pinterest.com"
          target="_blank" rel="noreferrer" aria-label="Pinterest">
          <FaPinterestP />
        </a>

      </div>

     
      <div className="hero-inner">

        <div className="hero-content">

          <p className="hero-small-title">
            Dera.
          </p>

          <h1>
            Awaken <span className="hero-script">Your</span>
            <br />
            Senses with
            <br />
            Our Premium
            <br />
            Coffee Blends
          </h1>

          <p className="hero-description">
            The coffee is brewed from first roasting the green coffee beans in a brazier, given an opportunity
            to sample. Experience the rich aroma and unforgettable taste of freshly crafted coffee.
          </p>

          <Link to="/menu" className="hero-order-btn">
            Order Now
            <span>»</span>
          </Link>

        </div>

      </div>

      
      <div className="hero-bottom-line">
        <span>EST. DERA.</span>
        <span>CRAFTED WITH PASSION · SERVED WITH LOVE</span>
      </div>

    </section>
  );
}

export default Home;
