import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./ReturnPolicy.css";
import { FaUndoAlt } from "react-icons/fa";

const ReturnPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Return Policy | Organza Grocery</title>
        <meta
          name="description"
          content="Read Organza’s return and refund policy. Learn how we handle returns, refunds, and replacements for grocery orders."
        />
      </Helmet>

      <div className="return-page">
        {/* === Header Box === */}
        <div className="return-header-box">
          <div className="return-header-left">
            <h2 className="return-title">Return Policy</h2>
          </div>
          <div className="return-header-right">
                <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Return Policy</span>
</div>
          </div>
        </div>

        {/* === Content === */}
        <div className="return-content">
          <div className="return-left-section">
            <div className="return-box">
              <div className="return-box-header">OUR RETURN POLICY</div>

              <div className="return-text-content">
                <p>
                  At Organza, customer satisfaction is our top priority. If you
                  receive a damaged, expired, or incorrect product, we are here
                  to help resolve it quickly and fairly.
                </p>

                <p>
                  Due to the nature of grocery and perishable items, returns are
                  accepted only under specific conditions such as quality
                  issues, missing items, or wrong deliveries.
                </p>

                <p>
                  Customers are requested to raise a return or refund request
                  within 24 hours of delivery along with clear photos of the
                  product. Once verified, we will initiate a replacement or
                  refund as applicable.
                </p>

                <p>
                  Refunds (if approved) will be processed to the original
                  payment method within 5–7 working days.
                </p>
              </div>
            </div>

            <div className="return-back-home">
              <Link to="/" className="return-back-home-link">
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* === Right Info Box === */}
          <div className="return-info-box">
            <div className="return-info-row">
              <span>Important Notes</span>
            </div>

            <p className="return-points">
              • Perishable items are non-returnable  
              <br />• Report issues within 24 hours  
              <br />• Images required for verification  
              <br />• Refunds take 5–7 business days  
              <br />• Policy subject to change  
            </p>

            <hr />

            <div className="return-highlight">
              <FaUndoAlt className="return-icon" />
              Hassle-free returns you can trust
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReturnPolicy;
