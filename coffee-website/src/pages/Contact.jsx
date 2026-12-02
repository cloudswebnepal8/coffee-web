
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPinterestP
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting Dera Coffee!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">

      
      <div className="contact-header">
        <span className="contact-eyebrow">
          WE WOULD LOVE TO HEAR FROM YOU
        </span>

        <h1>
          Get In <span>Touch</span>
        </h1>

        <p>
          Have a question or want to say hello?
          We'd love to hear from you.
        </p>

        <div className="contact-heading-line"></div>
      </div>

     
      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Connect</h2>

          <p className="contact-description">
            Whether you're looking for your daily coffee,
            planning a visit, or simply want to know more
            about us, we're always happy to help.
          </p>

          
          <div className="contact-info-item">
            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3>Our Location</h3>
              <p>Bharatpur, Chitwan, Nepal</p>
            </div>
          </div>

          
          <div className="contact-info-item">
            <div className="contact-icon">
              <FaPhoneAlt />
            </div>

            <div>
              <h3>Call Us</h3>
              <p>+977 9800000000</p>
            </div>
          </div>

       
          <div className="contact-info-item">
            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <h3>Email Us</h3>
              <p>deracoffee@gmail.com</p>
            </div>
          </div>

          
          <div className="contact-info-item">
            <div className="contact-icon">
              <FaClock />
            </div>

            <div>
              <h3>Opening Hours</h3>
              <p>Monday - Thursday: 7 AM - 9 PM</p>
              <p>Friday: 7 AM - 10 PM</p>
              <p>Saturday: 7 AM - 12 PM</p>
              <p>Sunday: 8 AM - 8 PM</p>
            </div>
          </div>

         
          <div className="contact-social">
            <h3>Follow Us</h3>

            <div className="contact-social-icons">
              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaPinterestP />
              </a>
            </div>
          </div>

         
          <div className="contact-map">
            <iframe
              title="Dera  Location"
              src="https://www.google.com/maps?q=Bharatpur%2C%20Chitwan%2C%20Nepal&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Bharatpur%2C+Chitwan%2C+Nepal"
            target="_blank"
            rel="noreferrer"
            className="contact-map-link">
            View on Google Maps 
          </a>

        </div>

        
        <div className="contact-form-box">

          <span className="form-eyebrow">
            SEND US A MESSAGE
          </span>

          <h2>We'd Love to Hear From You</h2>

          <p>
            Fill out the form below and get in touch
            with our friendly team.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label>Your Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label>Subject</label>

              <input
                type="text"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>

              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <span></span>
            </button>

          </form>

          <div className="form-bottom-text">
            Thank you for choosing Dera.!
          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
