import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import "./Changepassword.css";
import { Helmet } from "react-helmet";

const API = process.env.REACT_APP_APIURL; 

const Changepassword = () => {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      toast.error("New passwords do not match!", { style: { fontSize: "14px" } });
      return;
    }

    try {
      const userCookie = Cookies.get("user");
      if (!userCookie) {
        toast.error("You must be logged in!", { style: { fontSize: "14px" } });
        return;
      }

      const user = JSON.parse(userCookie);
      const res = await axios.post(
        `${API}/api/change-password`,
        {
          email: user.email,
          oldPassword: form.oldPassword,
          newPassword: form.newPassword,
        },
        { withCredentials: true }
      );

toast.success(res.data.message || "Password updated successfully!", {
  style: { fontSize: "14px" },
});

Cookies.remove("user");

// ✅ set message for login page
sessionStorage.setItem(
  "passwordChanged",
  "Your password was updated successfully. Please log in again."
);

// ✅ Redirect to login
setTimeout(() => {
  window.location.href = "/login";
}, 1000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong!", {
        style: { fontSize: "14px" },
      });
    }
  };

  return (
      <>
    <Helmet>
      <title>Change Password</title>
      <meta
        name="description"
        content="Change your account password securely. Update your credentials to keep your account safe."
      />
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>

    <div className="products-page">
      {/* === Header Box === */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Change Password</h2>
        </div>
        <div className="products-header-right">
           <div className="breadcrumb">
 <Link to="/" className="breadcrumb-home" replace>
  Home
</Link>

    <span className="breadcrumb-separator">/</span>
    <span className="breadcrumb-current">Change Password</span>
  </div>
        </div>
      </div>

      {/* === Content === */}
      <div className="cart-content">
        <div className="cart-left-section">
          <div className="cart-items-box">
            <div className="cart-header">UPDATE YOUR PASSWORD</div>

            <div className="change-password-content">
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label>Old Password</label>
                  <input
                    type="password"
                    name="oldPassword"
                    value={form.oldPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={form.newPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn-change-password">
                  Update Password
                </button>
              </form>
            </div>
          </div>

          <div className="continue-shopping">
            <Link to="/" className="continue-link">
              ← Back to Home
            </Link>
          </div>
        </div>

        <div className="cart-summary-box">
          <div className="summary-row">
            <span>Password Tips</span>
          </div>

          <p className="password-tip">
            • Use at least 8 characters.  
            <br />• Include uppercase, lowercase, and a number.  
            <br />• Avoid reusing old passwords.  
          </p>

          <hr />

          <button
            className="checkout-btn"
            onClick={() => toast.info("Feature coming soon!", { style: { fontSize: "14px" } })}
          >
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default Changepassword;
