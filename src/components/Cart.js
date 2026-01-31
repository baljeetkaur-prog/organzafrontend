// src/components/Cart.jsx
import React, { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Cart.css";
import { Helmet } from "react-helmet";  
const Cart = () => {
  const { cartdata, carttotal, removeFromCart, updateQuantity } = useCart();
  const [showPromo, setShowPromo] = useState(false);
  const navigate = useNavigate();

if (!cartdata || cartdata.length === 0)
  return (


    <div className="products-page">
      <div className="empty-cart-container">
        {/* Empty Cart Image */}
        <img
          src="/images/empty-cart.png"
          alt="Empty Cart"
          className="empty-cart-image"
        />

        <h2>Your cart is empty</h2>
        <p>Looks like you haven’t added any items yet.</p>

        <Link to="/products" className="continue-link-btn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );


  return (
     <>
      <Helmet>
        <title>Cart</title>
        <meta
          name="description"
          content="Your shopping cart is currently empty. Browse products, add items to cart, and enjoy fast delivery and secure checkout."
        />
      </Helmet>
    <div className="products-page">
      {/* Header */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Cart</h2>
        </div>
<div className="products-header-right">
       <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Cart</span>
</div>
</div>
      </div>

      {/* Cart Content */}
      <div className="cart-content">
        <div className="cart-left-section">
          {/* Left: Cart Items */}
          <div className="cart-items-box">
            <div className="cart-header">SHOPPING CART</div>

            {cartdata.map((item) => (
              <div className="cart-item" key={item.key}>
                <div className="cart-img">
                  <img
                    src={item.image.startsWith("http") ? item.image : `${process.env.REACT_APP_APIURL}${item.image}`}
                    alt={item.name}
                  />
                </div>

                <div className="cart-details">
                  <div className="cart-item-name">{item.name}</div>

                  <div className="cart-pricing-row">
                    {item.originalPrice > item.price && (
                      <>
                        <span className="cart-old-price">₹{item.originalPrice}</span>
                        <span className="cart-discount-tag">
                          -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                        </span>
                      </>
                    )}
                  </div>

                  <div className="cart-final-price">₹{item.price}</div>

                  <div className="cart-quantity">Quantity: {item.quantity}</div>
                </div>

<div className="cart-actions">
  <div className="quantity-box">
    <button onClick={() => item.key && updateQuantity(item.key, item.quantity - 1)}>-</button>
    <span>{item.quantity}</span>
    <button onClick={() => item.key && updateQuantity(item.key, item.quantity + 1)}>+</button>
  </div>

  {/* Total + delete stays in one row on desktop */}
  <div className="total-delete">
    <div className="item-total">₹{item.price * item.quantity}</div>
    <FaTrashAlt
      className="delete-icon"
      onClick={() => item.key && removeFromCart(item.key)}
      style={{ cursor: item.key ? "pointer" : "not-allowed", opacity: item.key ? 1 : 0.5 }}
    />
  </div>
</div>



              </div>
            ))}
          </div>

          {/* Continue Shopping link BELOW the left box */}
          <div className="continue-shopping">
            <Link to="/products" className="continue-link">
              &lt; Continue Shopping
            </Link>
          </div>
        </div>

        {/* Right: Summary Box */}
      {/* Right: Summary Box */}
<div className="cart-summary-box">
  <div className="summary-row">
    <span>{cartdata.length} items</span>
    <span>₹{carttotal}</span>
  </div>

  <div className="summary-row">
    <span>Shipping</span>
    <span className="green-text">Free</span>
  </div>

  <hr />

  <div className="summary-row total-row">
    <span>Total (tax incl.)</span>
    <span>₹{carttotal}</span>
  </div>

  {/* Toggle promo code */}
  <div className="promo-toggle" onClick={() => setShowPromo((prev) => !prev)}>
    {showPromo ? "Close" : "Have a promo code?"}
  </div>

  {showPromo && (
    <div className="promo-box">
      <input type="text" placeholder="Promo code" />
      <button>Add</button>
    </div>
  )}

  <hr />

  <button className="checkout-btn" onClick={() => navigate("/checkout")}>
    Proceed to Checkout
  </button>

  {/* Continue Shopping link (mobile only) */}
  <div className="continue-shopping mobile-only">
    <Link to="/products" className="continue-link">
      &lt; Continue Shopping
    </Link>
  </div>
</div>

      </div>
    </div>
    </>
  );
};

export default Cart;
