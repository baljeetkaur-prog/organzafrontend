import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet"; // ✅ import Helmet
import "./Register.css";

const API = process.env.REACT_APP_APIURL; 

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API}/api/register`, formData);

      toast.success(res.data.message || "Registered successfully!");

      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed!");
      console.error(err);
    }
  };

  return (
    <div className="register-page">
      {/* ✅ Helmet for SEO */}
      <Helmet>
        <title>Register - Organza Grocery Store</title>
        <meta
          name="description"
          content="Create your account at Fresh Grocery Store and start shopping fresh fruits, vegetables, and daily essentials online."
        />
      </Helmet>

      <img
        src="/images/register_bg.jpg"
        alt="Background"
        className="register-bg"
      />
      <div className="register-overlay"></div>

      <div className="register-container">
        <div className="register-box">
          <h2>Create Your Account</h2>
          <p className="register-subtitle">
            Join our grocery family and start shopping fresh!
          </p>

          <form onSubmit={handleSubmit} className="register-form">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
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
            <button type="submit" className="register-btn">
              Register & Start Shopping <FiShoppingCart size={15} />
            </button>
          </form>

          <p className="register-login">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <p className="back-home">
            <Link to="/">← Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
