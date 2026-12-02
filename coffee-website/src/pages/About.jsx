import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <div className="about-overlay">
          <div className="about-content">

            <span className="about-label">
              WELCOME TO COFFEE HOUSE
            </span>

            <h1>
              More Than Just
              <span> Coffee.</span>
            </h1>

            <div className="about-line"></div>

            <p>
              Coffee House is a place where passion meets flavor.
              We believe every cup of coffee tells a story and
              every moment deserves something special.
            </p>

            <p>
              Our mission is to serve quality coffee and create
              a comfortable space where people can connect,
              relax and enjoy life's little moments.
            </p>

            <p className="about-quote">
              "Every cup tells a story. Make yours memorable."
            </p>

          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </>
  );
}

export default About;
