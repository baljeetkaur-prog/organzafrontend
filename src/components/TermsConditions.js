import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./TermsConditions.css";
import { FaFileContract } from "react-icons/fa";

const TermsConditions = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | Organza Grocery</title>
        <meta
          name="description"
          content="Read the terms and conditions governing the use of Organza Grocery’s website and services."
        />
      </Helmet>

      <div className="terms-page">
        {/* === Header Box === */}
        <div className="terms-header-box">
          <div className="terms-header-left">
            <h2 className="terms-title">Terms & Conditions</h2>
          </div>
          <div className="terms-header-right">
                 <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Terms & Conditions</span>
</div>
          </div>
        </div>

        {/* === Content === */}
        <div className="terms-content">
          <div className="terms-left-section">
            <div className="terms-box">
              <div className="terms-box-header">GENERAL TERMS</div>

              <div className="terms-text-content">
                <p>
                  By accessing or using Organza Grocery, you agree to be bound
                  by these Terms and Conditions. If you do not agree, please do
                  not use our website or services.
                </p>

                <p>
                  Organza reserves the right to modify, update, or change these
                  terms at any time without prior notice. Continued use of the
                  website constitutes acceptance of the revised terms.
                </p>

                <p>
                  All content, product listings, pricing, and availability are
                  subject to change. We strive for accuracy but do not guarantee
                  that all information is error-free.
                </p>

                <p>
                  Misuse of the website, fraudulent activity, or violation of
                  applicable laws may result in suspension or termination of
                  access.
                </p>
              </div>
            </div>

            <div className="terms-back-home">
              <Link to="/" className="terms-back-home-link">
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* === Right Info Box === */}
          <div className="terms-info-box">
            <div className="terms-info-row">
              <span>Key Points</span>
            </div>

            <p className="terms-points">
              • Use services responsibly  
              <br />• Prices subject to change  
              <br />• Content is for personal use  
              <br />• Orders subject to availability  
              <br />• Legal compliance required  
            </p>

            <hr />

            <div className="terms-highlight">
              <FaFileContract className="terms-icon" />
              Transparency & trust at every step
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsConditions;
