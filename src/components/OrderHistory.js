// src/components/OrderHistory.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./OrderHistory.css";
import { useCart } from "./CartContext";
import { FaPen, FaPenAlt, FaRegCommentDots } from "react-icons/fa";
import { Helmet } from "react-helmet";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const pageTitle = "Order History";
  const { pdata } = useCart();
  const userId = pdata?._id;
  const API=process.env.REACT_APP_APIURL; 

  const steps = ["Confirmed", "Packed", "Out for Delivery", "Delivered"];

  const getStoredTrackingStep = (orderId) => {
    const stored = localStorage.getItem(`trackingStep_${orderId}`);
    if (stored !== null) return Number(stored);

    const randomStep = Math.floor(Math.random() * steps.length);
    localStorage.setItem(`trackingStep_${orderId}`, randomStep);
    return randomStep;
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `${API}/api/order/user/${userId}`
        );
        setOrders(res.data.orders || []);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchOrders();
    else setLoading(false);
  }, [userId]);

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading your orders...</h2>;
  }

  if (!orders.length) {
    return (
      <div className="products-page">
        <h2 style={{ padding: "30px" }}>No orders found.</h2>
        <div className="continue-shopping">
          <Link to="/products" className="continue-link">
            &lt; Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

 return (
  <>
    <Helmet>
      <title>Order History</title>
      <meta
        name="description"
        content="View your order history, track deliveries, check order status, and manage your past purchases."
      />
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <div className="products-page">
      {/* Header */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">{pageTitle}</h2>
        </div>
        <div className="products-header-right">
     <div className="breadcrumb">
  <Link to="/" className="breadcrumb-home">Home</Link>
  <span className="breadcrumb-separator">/</span>
  <span className="breadcrumb-current">{pageTitle}</span>
</div>

        </div>
      </div>

      <div className="cart-content">
        <div className="cart-left-section">
          <div className="cart-items-box">
            <div className="cart-header">MY ORDERS</div>

            {orders.map((order) => {
              const currentStep = getStoredTrackingStep(order._id);

              return (
                <div key={order._id} className="order-box">
                  {/* Order Header */}
                  <div className="order-top">
                    <span className="order-id">Order ID: #{order._id}</span>
                    <span className="order-status status-confirmed">
                      Confirmed
                    </span>
                  </div>

                  <div className="order-divider" />

                  {/* Tracking */}
                  <div className="order-tracking">
                    <div className="tracking-location">
                      <strong>Delivery Address:</strong>{" "}
                      {order.address
                        ? `${order.address.street}, ${order.address.city}, ${order.address.state} - ${order.address.pincode}`
                        : "N/A"}
                    </div>

                    <div className="tracking-estimate">
                      <strong>ETA:</strong>{" "}
                      {order.address?.city?.toLowerCase().includes("phagwara")
                        ? "Reaching in 20 min"
                        : "Reaching in 1-2 hours"}
                    </div>

                    <div className="tracking-steps">
                      {steps.map((step, idx) => (
                        <div
                          key={idx}
                          className={`tracking-step ${idx <= currentStep ? "done" : ""}`}
                        >
                          <span className="step-circle" />
                          <span className="step-text">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="order-divider" />

                  {/* Items */}
                  {order.items.map((item) => (
                    <div className="cart-item" key={item.productId}>
                      <div className="cart-img">
                        <img
                          src={
                            item.image?.startsWith("http")
                              ? item.image
                              : `${process.env.REACT_APP_APIURL}${item.image}`
                          }
                          alt={item.name}
                        />
                      </div>

                      <div className="cart-details">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="order-cart-final-price">
                          Price: ₹{item.price} &nbsp;|&nbsp; Qty: {item.quantity}
                        </div>
<Link
  to={`/product-review/${item.productId}`}
  state={{ product: item, orderId: order._id }}
  className="item-review-link"
>
  <FaPen className="review-icon" />
  <span>Write a review</span>
</Link>



    </div>

                      <div className="item-total">
                        Item Total: ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}

                  <div className="order-divider" />

                  <div className="order-footer">
                    <span>
                      Ordered on:{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                    <span className="order-total">
                      Order Total: ₹{order.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="continue-shopping">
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

export default OrderHistory;
