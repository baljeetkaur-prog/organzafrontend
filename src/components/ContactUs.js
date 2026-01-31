import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./ContactUs.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaHeadset } from "react-icons/fa";

const ContactUs = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Organza Grocery</title>
        <meta
          name="description"
          content="Get in touch with Organza Grocery. We are here to help you with orders, support, and inquiries."
        />
      </Helmet>

      <div className="contactus-page">
        {/* === Header Box === */}
        <div className="contactus-header-box">
          <div className="contactus-header-left">
            <h2 className="contactus-title">Contact Us</h2>
          </div>
          <div className="contactus-header-right">
                 <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Contact Us</span>
</div>
          </div>
        </div>

        {/* === Content === */}
        <div className="contactus-content">
          <div className="contactus-left-section">
            <div className="contactus-box">
              <div className="contactus-box-header">GET IN TOUCH</div>

              <div className="contactus-text-content">
                <p>
                  Have a question, feedback, or need help with your order?  
                  We’d love to hear from you. Our team is always ready to assist.
                </p>

                <p>
                  Reach out to us using the contact details provided, and we’ll
                  get back to you as soon as possible.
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
          <div className="contactus-info-box">
            <div className="info-row">
              <span>Contact Details</span>
            </div>

            <div className="contactus-points">
              <p>
                <FaMapMarkerAlt className="contactus-icon" />
                24, Green Market Road, Sector 15, Noida,  
                Uttar Pradesh 201301
              </p>

              <p>
                <FaPhoneAlt className="contactus-icon" />
                +91 98765 43210  
                <br /> +91 120 456 7890
              </p>

              <p>
                <FaEnvelope className="contactus-icon" />
                support@organzagrocery.in
              </p>
            </div>

            <hr />

          <div className="contactus-highlight">
  <FaHeadset className="contactus-highlight-icon" />
  We’re here to help you
</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
