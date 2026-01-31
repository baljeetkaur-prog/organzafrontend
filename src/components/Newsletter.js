import "./Newsletter.css";
import { FaRegEnvelope, FaPaperPlane } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { pdata } = useCart(); // 👈 same auth source as Footer

  const handleSubscribe = () => {
    // 🔒 Not logged in
    if (!pdata || !pdata._id) {
      toast.info("Please login to subscribe to our newsletter");
      sessionStorage.setItem("returnURL", "/");
      navigate("/login");
      return;
    }

    // 🔁 Already subscribed check
    const subscribedUsers =
      JSON.parse(localStorage.getItem("newsletterSubscribers")) || [];

    const alreadySubscribed = subscribedUsers.includes(pdata._id);

    if (alreadySubscribed) {
      toast.warning("You have already subscribed to our newsletter");
      return;
    }

    // ✅ Subscribe user
    subscribedUsers.push(pdata._id);
    localStorage.setItem(
      "newsletterSubscribers",
      JSON.stringify(subscribedUsers)
    );

    toast.success("Subscribed successfully!");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-box">
        {/* Left */}
        <div className="newsletter-left">
          <div className="newsletter-icon">
            <FaPaperPlane />
          </div>
          <div className="newsletter-text">
            <h3>SIGN UP TO NEWSLETTER</h3>
            <p>stay up to date with new collections and exclusive offers.</p>
          </div>
        </div>

        {/* Right */}
        <div className="newsletter-right">
          <div className="newsletter-input-wrapper">
            <FaRegEnvelope className="mail-icon" />
            <input
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleSubscribe}>Subscribe</button>
          </div>
          <div className="underline"></div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
