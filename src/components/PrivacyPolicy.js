import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./PrivacyPolicy.css";
import { FaShieldAlt } from "react-icons/fa";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Organza Grocery</title>
        <meta
          name="description"
          content="Read Organza Grocery's privacy policy to understand how we collect, use, and protect your personal information."
        />
      </Helmet>

      <div className="privacy-page">
        {/* === Header Box === */}
        <div className="privacy-header-box">
          <div className="privacy-header-left">
            <h2 className="privacy-title">Privacy Policy</h2>
          </div>
          <div className="privacy-header-right">
                 <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Privacy Policy</span>
</div>
          </div>
        </div>

        {/* === Content === */}
        <div className="privacy-content">
          <div className="privacy-left-section">
            <div className="privacy-box">
              <div className="privacy-box-header">YOUR PRIVACY MATTERS</div>

              <div className="privacy-text-content">
                <p>
                  At Organza Grocery, we respect your privacy and are committed
                  to protecting your personal information. This policy explains
                  how we collect, use, and safeguard your data.
                </p>

                <p>
                  We collect information such as name, contact details, delivery
                  address, and payment preferences solely to process orders and
                  improve our services.
                </p>

                <p>
                  Your personal data is never sold or shared with third parties
                  except where required to complete your order or comply with
                  legal obligations.
                </p>

                <p>
                  We use secure technologies and procedures to prevent
                  unauthorized access, ensuring your information remains safe
                  with us.
                </p>

                <p>
                  By using our website, you consent to the practices described
                  in this Privacy Policy.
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
          <div className="privacy-info-box">
            <div className="info-row">
              <span>Data Protection</span>
            </div>

            <p className="privacy-points">
              • Secure transactions  
              <br />• Encrypted data storage  
              <br />• Limited data access  
              <br />• Transparency & trust  
            </p>

            <hr />

            <div className="privacy-highlight">
              <FaShieldAlt className="privacy-icon" />
              Your data is safe with us
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
