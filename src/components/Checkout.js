import React, { useState, useEffect } from "react";
import "./Checkout.css";
import { toast } from "react-toastify";
import { useCart } from "./CartContext"; 
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";

const Checkout = () => {
  const { cartdata, carttotal, clearCart, pdata } = useCart();
  const navigate = useNavigate();
  const API=process.env.REACT_APP_APIURL; 

  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });

  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [previousInfos, setPreviousInfos] = useState([]);

  // Fetch previous orders for this user
  useEffect(() => {
    const fetchPreviousInfo = async () => {
      if (!pdata?._id) return;
      try {
        const res = await axios.get(
          `${API}/api/order/user/${pdata._id}`
        );
        if (res.data.success) {
          // Get unique previous info (customer + address)
          const uniqueInfos = [];
          res.data.orders.forEach(order => {
            const exists = uniqueInfos.some(
              info =>
                info.customer.email === order.customer.email &&
                info.address.street === order.address.street
            );
            if (!exists) uniqueInfos.push({ ...order });
          });
          setPreviousInfos(uniqueInfos);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchPreviousInfo();
  }, [pdata]);

  const orderSummary = {
    items: cartdata.reduce((acc, item) => acc + item.quantity, 0),
    subtotal: carttotal,
    shipping: 0,
    total: carttotal,
  };

  const handleCustomerChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value);
  };

  const selectPreviousInfo = (info) => {
    setCustomer(info.customer);
    setAddress(info.address);
  };

  const handlePayNow = async () => {
    if (!pdata?._id) {
      toast.error("Please login first!");
      return;
    }

    if (cartdata.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    try {
      const payload = {
        userId: pdata._id,
        items: cartdata.map(item => ({
          productId: item.productId,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
        customer,
        address,
        paymentMethod,
        total: orderSummary.total,
      };

      const res = await axios.post(
        `${API}/api/order`,
        payload,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Order placed successfully!");
        clearCart();
      navigate(`/order-success/${res.data.orderId}`);
      } else {
        toast.error(res.data.message || "Failed to place order");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order. Please try again.");
    }
  };

  return (
  <>
    <Helmet>
      <title>Checkout</title>
      <meta
        name="description"
        content="Complete your checkout securely. Review your order, choose payment method, and place your order with fast delivery."
      />
    </Helmet>
    <div className="products-page">
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Checkout</h2>
        </div>
     <div className="products-header-right">
       <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Checkout</span>
</div>
</div>

      </div>

      <div className="checkout-content">
        <div className="checkout-left">
          {/* Customer Info */}
          <div className="checkout-box">
            <div className="checkout-box-header">CUSTOMER INFORMATION</div>
            <div className="checkout-form">
              <div className="checkout-row">
                <input type="text" name="firstName" placeholder="First Name"
                  value={customer.firstName} onChange={handleCustomerChange} />
                <input type="text" name="lastName" placeholder="Last Name"
                  value={customer.lastName} onChange={handleCustomerChange} />
              </div>
              <input type="text" name="phone" placeholder="Phone Number"
                value={customer.phone} onChange={handleCustomerChange} />
              <input type="email" name="email" placeholder="Email Address"
                value={customer.email} onChange={handleCustomerChange} />
            </div>
          </div>

          {/* Delivery Address */}
          <div className="checkout-box">
            <div className="checkout-box-header">DELIVERY ADDRESS</div>
            <div className="checkout-form">
              <input type="text" name="street" placeholder="Street Address"
                value={address.street} onChange={handleAddressChange} />
              <div className="checkout-row">
                <input type="text" name="city" placeholder="City"
                  value={address.city} onChange={handleAddressChange} />
                <input type="text" name="state" placeholder="State"
                  value={address.state} onChange={handleAddressChange} />
              </div>
              <input type="text" name="pincode" placeholder="Pincode"
                value={address.pincode} onChange={handleAddressChange} />
            </div>
          </div>

          {/* Payment Method */}
          <div className="checkout-box">
            <div className="checkout-box-header">PAYMENT METHOD</div>
            <div className="payment-options">
              <label className="payment-option">
                <input type="radio" value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={handlePaymentChange} />
                Cash on Delivery
              </label>
              <label className="payment-option">
                <input type="radio" value="card"
                  checked={paymentMethod === "card"}
                  onChange={handlePaymentChange} />
                Credit / Debit Card
              </label>
              <label className="payment-option">
                <input type="radio" value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={handlePaymentChange} />
                UPI / Wallets
              </label>
            </div>
          </div>
        </div>

        {/* Summary Box */}
        <div className="checkout-summary-box">
          <div className="summary-row">
            <span>{orderSummary.items} items</span>
            <span>₹{orderSummary.subtotal}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="green-text">Free</span>
          </div>
          <hr />
          <div className="summary-row total-row">
            <span>Total (tax incl.)</span>
            <span>₹{orderSummary.total}</span>
          </div>
          <hr />
          <button className="pay-now-btn" onClick={handlePayNow}>
            Pay Now
          </button>

          {/* Previous Info Selection */}
          {previousInfos.length > 0 && (
            <div className="previous-info-box">
              <h4>Use Previous Info</h4>
              {previousInfos.map((info, index) => (
                <label key={index} className="previous-info-option">
                  <input
                    type="radio"
                    name="previousInfo"
                    onChange={() => selectPreviousInfo(info)}
                  />
                  {info.customer.firstName} {info.customer.lastName}, {info.address.street}, {info.address.city}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
};

export default Checkout;
