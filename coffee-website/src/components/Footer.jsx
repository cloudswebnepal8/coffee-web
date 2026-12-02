
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaPinterestP,
} from "react-icons/fa6";
function Footer() {
  return (
    <footer className="dera-footer">

      
      <div className="side-logo side-logo-left">
        <span>Dera.</span>
        
      </div>

      <div className="side-logo side-logo-right">
        <span>Dera.</span>
      </div>

      <div className="footer-center-logo">
        <div className="footer-logo-text">
          <span>Dera.</span>
         
        </div>
      </div>

      
      <div className="dera-footer-container">

        <div className="dera-footer-column company-column">
          <h3>Company About</h3>

          <p>
            Get In Touch With Us: Feel Free To Reach
            Out To Our Team. We're Here To Assist You
            And Answer Any Questions You May Have.
          </p>

          <div className="dera-social-icons">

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
        </div>

        <div className="dera-footer-column pages-column">
          <h3>Pages</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/contact">Get In Touch</Link></li>
          </ul>
        </div>

      
        <div className="dera-footer-column hours-column">
          <h3>Opening Hours</h3>

          <ul className="dera-opening-hours">
            <li>
              <span>Monday – Tuesday</span>
              <span>07:00 AM - 9:00 PM</span>
            </li>

            <li>
              <span>Friday</span>
              <span>07:00 AM - 12:00 AM</span>
            </li>

            <li>
              <span>Saturday</span>
              <span>07:00 AM - 12:00 AM</span>
            </li>

            <li>
              <span>Sunday</span>
              <span>07:00 AM - 8:00 PM</span>
            </li>
          </ul>
        </div>

        <div className="dera-footer-column location-column">
          <h3>Location</h3>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Bharatpur%2C+Chitwan%2C+Nepal"
            target="_blank"
            rel="noreferrer"
            className="dera-map"
          >
            <iframe
              title="Dera Coffee Location"
              src="https://maps.google.com/maps?q=Bharatpur%2C%20Chitwan%2C%20Nepal&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            ></iframe>
          </a>
        </div>

      </div>

      
      <div className="dera-contact-row">

        <h3>Contact Us</h3>

        <div className="dera-contact-item">
          <span className="contact-icon">📍</span>
          <p>Bharatpur, Chitwan, Nepal</p>
        </div>

        <div className="dera-contact-item">
          <span className="contact-icon">☎</span>
          <p>+977 9800000000</p>
        </div>

        <div className="dera-contact-item">
          <span className="contact-icon">✉</span>
          <p>info@Dera.com</p>
        </div>

      </div>

      
      <div className="dera-copyright">
        <p>Copy Right ©2026 Dera.</p>
      </div>

    </footer>
  );
}

export default Footer;
