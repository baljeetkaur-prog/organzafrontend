import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./FAQ.css";
import { FaQuestionCircle } from "react-icons/fa";

const FAQ = () => {
  return (
    <>
      <Helmet>
        <title>FAQs | Organza Grocery</title>
        <meta
          name="description"
          content="Frequently Asked Questions about Organza Grocery. Find answers about orders, delivery, payments, and more."
        />
      </Helmet>

      <div className="faq-page">
        {/* === Header Box === */}
        <div className="faq-header-box">
          <div className="faq-header-left">
            <h2 className="faq-title">FAQs</h2>
          </div>
          <div className="faq-header-right">
                 <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">FAQs</span>
</div>
          </div>
        </div>

        {/* === Content === */}
        <div className="faq-content">
          <div className="faq-left-section">
            <div className="faq-box">
              <div className="faq-box-header">FREQUENTLY ASKED QUESTIONS</div>

              <div className="faq-text-content">
                <p>
                  <strong>1. What is Organza Grocery?</strong><br />
                  Organza is an online grocery platform offering fresh,
                  organic, and high-quality daily essentials delivered to
                  your doorstep.
                </p>

                <p>
                  <strong>2. How do I place an order?</strong><br />
                  Simply browse products, add them to your cart, and
                  complete checkout using our secure payment options.
                </p>

                <p>
                  <strong>3. Do you offer same-day delivery?</strong><br />
                  Yes, same-day delivery is available in select locations
                  depending on order time and availability.
                </p>

                <p>
                  <strong>4. Are your products organic?</strong><br />
                  We prioritize organic and responsibly sourced products.
                  Each item goes through quality checks before delivery.
                </p>

                <p>
                  <strong>5. What payment methods are accepted?</strong><br />
                  We accept UPI, debit/credit cards, net banking, and
                  cash on delivery (where applicable).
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
          <div className="faq-info-box">
            <div className="info-row">
              <span>Need More Help?</span>
            </div>

            <p className="faq-points">
              • Order & delivery questions  
              <br />• Payment & refunds  
              <br />• Product quality  
              <br />• Account & support  
            </p>

            <hr />

            <div className="faq-highlight">
              <FaQuestionCircle className="faq-icon" />
              We’re always happy to help
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;
