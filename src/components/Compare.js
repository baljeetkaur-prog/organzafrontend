import React from "react";
import "./Compare.css";
import { FaTrashAlt, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCompare } from "./CompareContext"; // ✅ import context
import { Helmet } from "react-helmet"; // ✅ import Helmet

const Compare = () => {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();

  return (
    <div className="products-page">
      {/* ✅ Helmet for SEO */}
      <Helmet>
        <title>Compare Products - Organza Grocery Store</title>
        <meta
          name="description"
          content="Compare your favorite products at Fresh Grocery Store. View prices, ratings, shelf life, and make informed choices before adding items to your cart."
        />
      </Helmet>

      {/* Header */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Compare Products</h2>
        </div>
        <div className="products-header-right">
               <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Product Compare</span>
</div>
        </div>
      </div>

      {/* Comparison Container */}
      <div className="compare-container">
        {compareItems.length === 0 ? (
          <div className="empty-compare">No items added for comparison.</div>
        ) : (
          <div className="compare-table">
            {/* Image Row */}
            <div className="compare-row">
              <div className="compare-label"></div>
              {compareItems.map((item) => (
                <div className="compare-cell" key={item._id}>
                  <div className="compare-image-box">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="compare-name">{item.name}</div>
                  <FaTrashAlt
                    className="compare-delete-icon"
                    onClick={() => removeFromCompare(item._id)}
                  />
                </div>
              ))}
            </div>

            {/* Price Row */}
            <div className="compare-row">
              <div className="compare-label">Price</div>
              {compareItems.map((item) => (
                <div className="compare-cell" key={item._id}>
                  <div className="compare-old-price">₹{item.originalPrice}</div>
                  <div className="compare-new-price">₹{item.discountedPrice}</div>
                  <div className="compare-discount">
                    -{item.discountPercent}%
                  </div>
                </div>
              ))}
            </div>

            {/* Star Rating Row */}
            <div className="compare-row">
              <div className="compare-label">Rating</div>
              {compareItems.map((item) => (
                <div className="compare-cell" key={item._id}>
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < (item.starRating || 0) ? "filled" : "empty"}
                        style={{
                          color: i < (item.starRating || 0) ? "#ffc107" : "#e0e0e0",
                        }}
                      />
                    ))}
                    <span className="rating-text">{item.starRating || 0} / 5</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Shelf Life Row */}
            <div className="compare-row">
              <div className="compare-label">Shelf Life</div>
              {compareItems.map((item) => (
                <div className="compare-cell" key={item._id}>
                  {item.specifications?.shelfLife || "N/A"}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="compare-footer">
          <Link to="/products" className="compare-continue-link">
            &lt; Continue Shopping
          </Link>
          {compareItems.length > 0 && (
            <button className="clear-compare-btn" onClick={clearCompare}>
              Clear All
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Compare;
