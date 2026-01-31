// src/components/ProductReviews.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import { toast } from "react-toastify";
import "./ProductReviews.css";
import { useCart } from "./CartContext";
import { Helmet } from "react-helmet";

const ProductReviews = () => {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { pdata } = useCart();
  const API = process.env.REACT_APP_APIURL;

  const { product: initialProduct, orderId } = location.state || {};

  const [product, setProduct] = useState(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const productIdToSend = product?.productId || productId;

  useEffect(() => {
    const fetchProduct = async (id) => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    if (!product || !product.description) {
      fetchProduct(productIdToSend);
    }
  }, [product, productIdToSend, API]);

  const handleSubmit = async () => {
    if (!pdata?._id) {
      toast.info("Please login to submit a review");
      navigate("/login");
      return;
    }
    if (rating < 1 || rating > 5) {
      toast.error("Please select a rating from 1 to 5 stars");
      return;
    }
    if (!comment.trim()) {
      toast.error("Please write a review comment");
      return;
    }

    try {
      await axios.post(`${API}/api/products/${productIdToSend}/review`, {
        rating,
        comment: comment.trim(),
        userId: pdata._id,
        orderId: orderId || null,
      });
      toast.success("Thank you! Your review has been submitted.");
      navigate("/order-history");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to submit review");
    }
  };

  if (loading) return <p style={{ padding: "30px", textAlign: "center" }}>Loading product...</p>;
  if (!product) return <p style={{ padding: "30px", textAlign: "center" }}>Product not found.</p>;

 return (
  <>
    <Helmet>
      <title>Write a Review</title>
      <meta
        name="description"
        content="Write a product review and share your experience. Rate products and help other customers make better choices."
      />
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <div className="product-review-page">
      {/* Header */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Write a Review</h2>
        </div>
        <div className="products-header-right">
       <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Product Review</span>
</div>

        </div>
      </div>

      {/* Left + Right Sections like Cart */}
      <div className="review-content">
        {/* Left: Product Info */}
        <div className="review-left-section">
          <div className="review-product-box">
            <img
              src={product.image || "/fallback-image.jpg"}
              alt={product.name}
              onError={(e) => (e.target.src = "/fallback-image.jpg")}
            />
            <h3>{product.name}</h3>
            <p>₹{product.discountedPrice || product.price || product.originalPrice}</p>
          </div>
        </div>

        {/* Right: Review Input */}
        <div className="review-right-section">
          <div className="star-rating">
            <p>Your Rating:</p>
            <div className="stars">
              {[...Array(5)].map((_, i) => {
                const starValue = i + 1;
                return (
                  <label key={i}>
                    <input
                      type="radio"
                      name="rating"
                      value={starValue}
                      onClick={() => setRating(starValue)}
                      style={{ display: "none" }}
                    />
                    <FaStar
                      className="star"
                      size={32}
                      color={starValue <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                      onMouseEnter={() => setHover(starValue)}
                      onMouseLeave={() => setHover(0)}
                      style={{ cursor: "pointer", transition: "color 200ms" }}
                    />
                  </label>
                );
              })}
            </div>
            {rating > 0 && (
              <span style={{ marginLeft: "10px" }}>
                {rating} Star{rating > 1 ? "s" : ""}
              </span>
            )}
          </div>

          <div className="review-comment">
            <textarea
              placeholder="Share your experience with this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows="6"
            />
          </div>

          <button className="submit-review-btn" onClick={handleSubmit}>
            Submit Review
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProductReviews;
