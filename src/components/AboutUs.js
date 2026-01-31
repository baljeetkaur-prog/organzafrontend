import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./AboutUs.css";
import { FaLeaf } from "react-icons/fa";

const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Organza Grocery</title>
        <meta
          name="description"
          content="Learn more about Organza – your trusted online grocery store delivering fresh, organic, and quality products to your doorstep."
        />
      </Helmet>

      <div className="aboutus-page">
        {/* === Header Box === */}
        <div className="aboutus-header-box">
          <div className="aboutus-header-left">
            <h2 className="aboutus-title">About Us</h2>
          </div>
          <div className="aboutus-header-right">
               <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">About Us</span>
</div>
          </div>
        </div>

        {/* === Content === */}
        <div className="aboutus-content">
          <div className="aboutus-left-section">
            <div className="aboutus-box">
              <div className="aboutus-box-header">WHO WE ARE</div>

              <div className="aboutus-text-content">
                <p>
                  Organza is a modern online grocery store dedicated to bringing
                  fresh, organic, and high-quality products straight to your
                  doorstep. We believe that healthy living starts with the food
                  you choose every day.
                </p>

                <p>
                  Our mission is to make grocery shopping simple, reliable, and
                  affordable while maintaining transparency and trust with our
                  customers. From farm-fresh fruits and vegetables to everyday
                  pantry essentials, we carefully curate products that meet our
                  quality standards.
                </p>

                <p>
                  At Organza, we combine technology with responsible sourcing to
                  ensure a smooth shopping experience and timely delivery. Your
                  health, convenience, and satisfaction are at the heart of
                  everything we do.
                </p>
              </div>
            </div>

            <div className="back-home">
              <Link to="/" className="back-home-link">
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* === Right Info Box === */}
          <div className="aboutus-info-box">
            <div className="info-row">
              <span>Why Choose Organza?</span>
            </div>

            <p className="aboutus-points">
              • Fresh & organic products  
              <br />• Trusted quality checks  
              <br />• Easy online ordering  
              <br />• Fast & reliable delivery  
              <br />• Customer-first approach  
            </p>

            <hr />

         <div className="aboutus-highlight">
  <FaLeaf className="aboutus-icon" />
  Delivering goodness, one order at a time
</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
