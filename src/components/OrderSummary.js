import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./OrderSummary.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Helmet } from "react-helmet";

const OrderSummary = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const API=process.env.REACT_APP_APIURL; 

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(
          `${API}/api/order/${orderId}`
        );
        if (res.data.success) setOrder(res.data.order);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (!order)
    return (
      <div className="products-page">
        <h2 style={{ padding: "30px" }}>Loading order...</h2>
      </div>
    );

  const deliveryTime =
    order.address.city.toLowerCase() === "phagwara"
      ? "10-15 minutes"
      : "1-1.5 hours";

  const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);
const downloadInvoicePDF = async () => {
  const invoice = document.getElementById("invoice-pdf");

  const canvas = await html2canvas(invoice, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save(`Invoice-${order._id}.pdf`);
};




 return (
  <>
    <Helmet>
      <title>Order Summary</title>
      <meta
        name="description"
        content="View your order summary, items purchased, delivery details, payment status, and download invoice."
      />
    </Helmet>
    <div className="products-page">
      {/* Header / Breadcrumb */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Order Summary</h2>
        </div>
        <div className="products-header-right">
               <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Order #{order._id}</span>
</div>
        </div>
      </div>

      {/* Content */}
   <div className="cart-content" id="invoice-area">
    {/* Hidden Invoice for PDF */}
<div
  id="invoice-pdf"
  style={{
    position: "fixed",
    top: "-9999px",
    left: "-9999px",
    width: "210mm", // A4 width
    padding: "20px",
    background: "#fff",
  }}
>
  <div className="invoice-header">
    <div className="invoice-header-left">
      <img src="/images/logo.jpg" alt="Company Logo" className="invoice-logo" />
      <div className="company-details">
        <p>Fresh Groceries & Daily Needs</p>
        <p>Punjab, India</p>
      </div>
    </div>

    <div className="invoice-header-right">
      <h2>INVOICE</h2>
      <p><strong>Order ID:</strong> {order._id}</p>
      <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
      <p><strong>Invoice Generated:</strong> {new Date().toLocaleString()}</p>
    </div>
  </div>

  {/* Order items table */}
  <table className="invoice-table">
    <thead>
      <tr>
        <th>Product</th>
        <th>Qty</th>
        <th>Price</th>
        <th>Total</th>
      </tr>
    </thead>
<tbody>
  {order.items.map((item, idx) => (
    <tr key={idx}>
      <td style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img
          src={item.image.startsWith("http") ? item.image : `${process.env.REACT_APP_APIURL}${item.image}`}
          alt={item.name}
          style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "4px" }}
        />
        {item.name}
      </td>
      <td>{item.quantity}</td>
      <td>₹{item.price}</td>
      <td>₹{item.price * item.quantity}</td>
    </tr>
  ))}
</tbody>

  </table>

  {/* Summary */}
  <div className="invoice-summary">
    <p><strong>Delivery Address:</strong> {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pincode}</p>
    <p><strong>Payment Method:</strong> {order.paymentMethod.toUpperCase()}</p>
    <p><strong>Status:</strong> {order.status}</p>
    <p><strong>Total:</strong> ₹{order.total}</p>
  </div>
</div>

    

        {/* Left: Items */}
        <div className="cart-left-section">
          <div className="cart-items-box">
            <div className="cart-header">
  ORDER ID: <span className="order-id">{order._id}</span>
</div>

            {order.items.map((item, idx) => (
              <div className="cart-item" key={idx}>
                <div className="cart-img">
                  <img
                    src={
                      item.image.startsWith("http")
                        ? item.image
                        : `${process.env.REACT_APP_APIURL}${item.image}`
                    }
                    alt={item.name}
                  />
                </div>

                <div className="cart-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-final-price">₹{item.price}</div>
                  <div className="cart-quantity">Quantity: {item.quantity}</div>
                  <div className="item-total">₹{item.price * item.quantity}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Info */}
          <div className="cart-items-box-order" style={{ marginTop: "0px" }}>
            <strong>Delivery Address:</strong> {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pincode}
            <br />
            <strong>Estimated Delivery:</strong> {deliveryTime}
          </div>
        </div>
        
        

        {/* Right: Summary */}
        <div className="cart-summary-box">
          <div className="summary-row">
            <span>{totalItems} items</span>
            <span>₹{order.total}</span>
          </div>
          <div className="summary-row">
            <span>Payment Method</span>
            <span>{order.paymentMethod.toUpperCase()}</span>
          </div>
          <div className="summary-row">
            <span>Status</span>
            <span>{order.status}</span>
          </div>
          <hr />
       <div className="summary-row total-row">
  <span>Total (tax incl.)</span>
  <span>₹{order.total}</span>
</div>

<button className="invoice-btn" onClick={downloadInvoicePDF}>
  Download Invoice PDF
</button>


        </div>
      </div>
      
<div className="order-actions">
  <Link to="/order-history" className="track-order-btn">
    Track Order
  </Link>

  <Link to="/products" className="continue-link">
    &lt; Continue Shopping
  </Link>
</div>

    </div>
    </>
    
  );
};

export default OrderSummary;
