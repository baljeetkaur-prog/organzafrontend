import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FiLogIn } from "react-icons/fi";
import { Helmet } from "react-helmet"; // ✅ import Helmet
import "./Register.css";
import { useCart } from "./CartContext"; // use your CartContext

const API = process.env.REACT_APP_APIURL;

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { setpdata, fetchCart } = useCart();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const msg = sessionStorage.getItem("passwordChanged");
    if (msg) {
      toast.info(msg, { style: { fontSize: "14px" } });
      sessionStorage.removeItem("passwordChanged");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    setLoading(true);
    const res = await axios.post(`${API}/api/login`, formData, { withCredentials: true });

    if (res.data.message === "Login successful!") {
      // Save user in context
      setpdata(res.data.user);
      await fetchCart();

      toast.success("Logged in!");

      // ✅ Redirect back to previous page if available
      const returnURL = sessionStorage.getItem("returnURL");
      if (returnURL) {
        sessionStorage.removeItem("returnURL");
        navigate(returnURL); // go back to product page
      } else {
        navigate("/"); // fallback
      }
    } else {
      toast.error(res.data.message || "Login failed");
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="register-page">
      {/* ✅ Helmet for SEO */}
      <Helmet>
        <title>Login - Organza Grocery Store</title>
        <meta
          name="description"
          content="Log in to your Fresh Grocery Store account to continue shopping fresh fruits, vegetables, and daily essentials online."
        />
      </Helmet>

      <img src="/images/register_bg.jpg" alt="Background" className="register-bg" />
      <div className="register-overlay"></div>

      <div className="register-container">
        <div className="register-box">
          <h2>Welcome Back</h2>
          <p className="register-subtitle">Log in to continue shopping with us!</p>

          <form onSubmit={handleSubmit} className="register-form">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button type="submit" className="register-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login & Continue"} <FiLogIn size={15} />
            </button>
          </form>

          <p className="register-login">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
          <p className="back-home">
            <Link to="/">← Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
