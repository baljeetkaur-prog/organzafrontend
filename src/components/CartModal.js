import React from "react";
import "./CartModal.css";
import { FaCheckCircle, FaTimes, FaCheck } from "react-icons/fa";

const CartModal = ({ product, onClose }) => {
  if (!product) return null;

  const shippingCost = 4.0;
  const totalProducts = parseFloat(product.price * 0.9).toFixed(2);
  const total = (parseFloat(totalProducts) + shippingCost).toFixed(2);

  return (
    <div className="cart-modal-overlay">
      <div className="cart-modal">
        {/* Header */}
        <div className="cart-modal-header">
          <div className="cart-modal-header-left">
            <FaCheckCircle className="cart-success-icon" />
            <span>Product successfully added to your shopping cart</span>
          </div>
          <FaTimes className="cart-close-icon" onClick={onClose} />
        </div>

        {/* Modal content */}
        <div className="cart-modal-content">
          {/* Left: Product info */}
          <div className="cart-modal-left">
            <img src={product.image} alt={product.name} className="cart-modal-image" />
            <div className="cart-modal-product-info">
              <h4 className="cart-modal-name">{product.name}</h4>
              <p>Quantity: 1</p>
              <p>Price: ${(+product.price * 0.9).toFixed(2)}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="cart-modal-divider"></div>

          {/* Right: Summary */}
          <div className="cart-modal-right">
            <p>
              There is <strong>1 item</strong> in your cart.
            </p>
            <div className="cart-summary-line">
              <span>Total products:</span>
              <span>${totalProducts}</span>
            </div>
            <div className="cart-summary-line">
              <span>Total shipping:</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="cart-summary-total">
              <span>Total (tax incl.):</span>
              <span>${total}</span>
            </div>

            <div className="cart-modal-buttons">
              <button className="cart-btn continue" onClick={onClose}>
                Continue Shopping
              </button>
              <button className="cart-btn checkout">
                <FaCheck className="cart-btn-icon" /> Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
