import { useNavigate } from "react-router-dom";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaGoogle, FaLinkedinIn, FaPinterestP, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex, FaCcDiscover } from "react-icons/fa";
import { useCart } from "./CartContext";

const Footer = () => {
   const navigate = useNavigate();
  const { pdata } = useCart();
  const handleNavigation = (path, e) => {
    e.preventDefault(); // prevent default <a> behavior
    if (!pdata || !pdata._id) {
      sessionStorage.setItem("returnURL", path);
      navigate("/login");
    } else {
      navigate(path);
    }
  };
  return (
    <footer className="footer-section">
      <div className="footer-box">

        {/* Left Section */}
        <div className="footer-left">
          <img src="/images/logo.jpg" alt="Logo" className="footer-logo" />
   <p className="footer-description">
  Organza is your trusted online grocery store, bringing fresh produce, pantry essentials, and healthy products straight to your doorstep. 
  Shop smart, save time, and enjoy quality groceries delivered with care, making every meal wholesome and convenient.
</p>

          <h4 className="footer-follow">FOLLOW US</h4>
          <div className="footer-socials">
            <div className="social-icon facebook"><FaFacebookF /></div>
            <div className="social-icon twitter"><FaTwitter /></div>
            <div className="social-icon google"><FaGoogle /></div>
            <div className="social-icon linkedin"><FaLinkedinIn /></div>
            <div className="social-icon pinterest"><FaPinterestP /></div>
          </div>
        </div>

        {/* Right Section */}
        <div className="footer-right">

          {/* INFORMATION */}
          <div className="footer-column">
            <h4 className="info-head">INFORMATION</h4>
            <ul>
              <li><a href="/about-us">About Us</a></li>
              <li><a href="/contact-us">Contact Us</a></li>
               <li><a href="/faq">FAQ</a></li>
                <li><a href="/privacy-policy">Privacy Policy</a></li>
                 <li><a href="/return-policy">Return Policy</a></li>
          <li><a href="/terms-and-conditions">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* MY ACCOUNT */}
          <div className="footer-column">
      <h4 className="account-head">MY ACCOUNT</h4>
      <ul>
        <li>
          <a href="/order-history" onClick={(e) => handleNavigation("/order-history", e)}>Orders</a>
        </li>
        <li>
          <a href="/cart" onClick={(e) => handleNavigation("/cart", e)}>Cart</a>
        </li>
        <li>
          <a href="/product-comparison" onClick={(e) => handleNavigation("/product-comparison", e)}>Compare Products</a>
        </li>
        <li>
          <a href="/wishlist" onClick={(e) => handleNavigation("/wishlist", e)}>My Wishlist</a>
        </li>
      </ul>
    </div>

          {/* CONTACT INFO */}
          <div className="footer-column">
            <h4 className="contact-head">CONTACT INFO</h4>
<p className="contactinfo-p">Address: 24, Green Market Road, Sector 15, Noida, Uttar Pradesh 201301</p>
<p className="contactinfo-p">Phone: +91 98765 43210, +91 120 456 7890</p>
<p className="contactinfo-p">E-mail: support@organzagrocery.in</p>


            <h4>PAYMENT</h4>
<div className="footer-payments">
  <FaCcVisa className="payment-icon visa" />
  <FaCcMastercard className="payment-icon mastercard" />
  <FaCcPaypal className="payment-icon paypal" />
  <FaCcAmex className="payment-icon amex" />
  <FaCcDiscover className="payment-icon discover" /> 
</div>


          </div>

        </div>
      </div>

      {/* Bottom copyright */}
      <div className="footer-bottom">
        © 2026 All rights reserved. Organza.
      </div>
    </footer>
  );
};

export default Footer;
