import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import EyeModal from "./EyeModal";
import { useCompare } from "./CompareContext";
import { Helmet } from "react-helmet";
import {
  FaStar,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaPencilAlt,
  FaRegHeart,
  FaBalanceScale,
  FaHeart,
  FaWhatsapp,
} from "react-icons/fa";
import LeftSectionDetail from "./Leftsectiondetail";
import ProductImageZoom from "./ProductImageZoom";
import "./Productdetail.css";
import { toast } from "react-toastify";
import { useCart } from "./CartContext"; 
import { useWishlist } from "./WishListContext";


const API = process.env.REACT_APP_APIURL;

const Productdetail = () => {
const { slug } = useParams();
const id = slug ? slug.split("-").pop() : null;
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [mainImage, setMainImage] = useState("");
  const [modalProduct, setModalProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const trackRef = useRef(null);
  const [expanded, setExpanded] = useState({});
  const { addToCompare } = useCompare();
const { pdata, addToCart } = useCart();
const navigate=useNavigate(); 
 const { wishlist, addToWishlist} = useWishlist();
 
 const [reviews, setReviews] = useState([]);
 
 

  const toggleExpand = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const openEyeModal = (prod) => setModalProduct(prod);
  const closeEyeModal = () => setModalProduct(null);
  

  // 🔹 Fetch product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/api/products`);
        const found = res.data.find((p) => p._id === id);
if (found) {
  const discountPercent =
    found.originalPrice && found.discountedPrice
      ? Math.round(
          ((found.originalPrice - found.discountedPrice) / found.originalPrice) *
            100
        )
      : 0;

  // Latest 10 reviews
  let latestReviews = (found.reviews || [])
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10);

  // Fetch user names for each review
  latestReviews = await Promise.all(
    latestReviews.map(async (r) => {
      try {
        const userRes = await axios.get(`${API}/api/users/${r.userId}`);
        return { ...r, userName: userRes.data.name || "Anonymous" };
      } catch (err) {
        return { ...r, userName: "Anonymous" };
      }
    })
  );

  setProduct({ ...found, discountPercent });
  setReviews(latestReviews);

  setMainImage(
    found.image?.startsWith("http") ? found.image : `${API}${found.image}`
  );
}


      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p style={{ padding: "30px" }}>Loading product...</p>;
  if (!product)
    return <p style={{ padding: "30px" }}>Product not found.</p>;

  // 🔹 Frontend-only Add to Cart
const handleAddToCart = async () => {
  if (!pdata || !pdata._id) {
    toast.info("Please login to add to cart");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

const productToAdd = {
  productId: product._id,
  name: product.name,
  image: product.image?.startsWith("http")
    ? product.image
    : `${API}${product.image}`,
  price: product.discountedPrice || product.originalPrice,
  quantity,
};

  const success = await addToCart(productToAdd);
  if (success) {
    toast.success("Added to cart!");
  } else {
    toast.error("Failed to add product");
  }
};
const handleWishlistClick = async () => {
  // Always check fresh pdata here
  if (!pdata || !pdata._id) {
    toast.info("Please login to add to wishlist");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return; 
  }

  const productToWishlist = {
    productId: product._id.toString(),
    name: product.name,
    image: product.image?.startsWith("http")
      ? product.image
      : `${API}${product.image}`,
    price: product.discountedPrice || product.originalPrice,
  };

  const result = await addToWishlist(productToWishlist);

  if (result.success) {
    toast.success("Added to wishlist!");
  } else if (result.reason === "already_exists") {
    toast.info("Already in your wishlist");
  }
};


    const isInWishlist = wishlist.some(i => String(i.productId) === String(product._id));
    const handleAddToCompare = () => {
  const productToCompare = {
    _id: product._id,
    name: product.name,
    image: product.image?.startsWith("http")
      ? product.image
      : `${API}${product.image}`,
    originalPrice: product.originalPrice,
    discountedPrice: product.discountedPrice,
    discountPercent: product.discountPercent || 0,
    specifications: product.specifications || {},
    category: product.category || "N/A",
  };
  addToCompare(productToCompare);
};
const navigateToReview = () => {
  if (!pdata || !pdata._id) {
    toast.info("Please login to write a review");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  navigate(`/product-review/${product._id}`, { state: { product } });
};

  return (
    <>
  <Helmet>
    <title>
      {product?.name
        ? `${product.name} | Buy Online at Best Price`
        : "Product Details | Online Store"}
    </title>

    <meta
      name="description"
      content={
        product?.description
          ? product.description.substring(0, 155)
          : "Buy quality products online at best prices with fast delivery and secure checkout."
      }
    />

    <meta name="keywords" content={`${product?.name || ""}, online shopping, best price`} />
  </Helmet>

    <div className="product-detail-page">
      {/* Header */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">{product.name}</h2>
        </div>
        <div className="products-header-right">
       <div className="breadcrumb">
  <Link to="/" className="breadcrumb-home">Home</Link>
  <span className="breadcrumb-separator">/</span>
  <span className="breadcrumb-current">{product.name}</span>
</div>

        </div>
      </div>

      {/* Main Layout */}
      <div className="product-detail-content">
        {/* Left Sidebar */}
        <div className="product-left">
          <LeftSectionDetail
            product={product}
            expanded={expanded}
            toggleExpand={toggleExpand}
          />
        </div>

        {/* Center + Info */}
        <div className="product-main">
          <div className="product-top">
            {/* Image Section */}
            <div className="product-center">
              <div className="main-image-box">
                <ProductImageZoom src={mainImage} alt={product.name} />
              </div>

              {/* Related Images */}
           {/* Related Images */}
{product.relatedImages && product.relatedImages.length > 0 && (
  <div className="related-images-slider">
    <button
      className="nav-btn left"
      onClick={() => {
        if (trackRef.current) {
          const scrollAmount = trackRef.current.clientWidth;
          trackRef.current.scrollBy({
            left: -scrollAmount,
            behavior: "smooth",
          });
        }
      }}
    >
      &lt;
    </button>

    <div className="related-images-viewport">
      <div className="related-images-track" ref={trackRef}>
        {product.relatedImages.map((img, i) => (
          <img
            key={i}
            src={img.startsWith("http") ? img : `${API}${img}`}
            alt="related"
            onClick={() => setMainImage(img)}
            className="related-img"
          />
        ))}
      </div>
    </div>

    <button
      className="nav-btn right"
      onClick={() => {
        if (trackRef.current) {
          const scrollAmount = trackRef.current.clientWidth;
          trackRef.current.scrollBy({
            left: scrollAmount,
            behavior: "smooth",
          });
        }
      }}
    >
      &gt;
    </button>
  </div>
)}

            </div>

            {/* Product Info */}
            <div className="product-right">
              <div className="product-info-box">
                <h2>{product.name}</h2>

                {/* Rating + Review */}
                <div className="rating-review">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < (product.starRating || 0) ? "filled" : ""}
                      />
                    ))}
                  </div>
                  <span className="reviews">{product.review || 0} Reviews</span>
                  <div className="divider" />
               <div className="write-review-box" onClick={navigateToReview} style={{ cursor: "pointer" }}>
  <FaPencilAlt className="review-icon" />
  <span className="write-review">Write a review</span>
</div>
                </div>

                {/* Price */}
                <div className="price-box">
                  {product.originalPrice > product.discountedPrice && (
                    <p className="original-price">
                      ₹{product.originalPrice.toFixed(2)}
                    </p>
                  )}
                  <div className="discounted-box">
                    <span className="discounted-price">
                      ₹{product.discountedPrice.toFixed(2)}
                    </span>
                    {product.discountPercent > 0 && (
                      <span className="save-tag">
                        Save {product.discountPercent}%
                      </span>
                    )}
                  </div>
                  <p className="tax-info">Tax included</p>
                </div>

                <p className="description">{product.description}</p>

                {/* Quantity + Add to cart */}
                <div className="prod-quantity-box">
                  <label>Quantity</label>
                  <div className="quantity-row">
                    <div className="quantity-control">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        -
                      </button>
                      <span>{quantity}</span>
                      <button onClick={() => setQuantity((q) => q + 1)}>+</button>
                    </div>

                    <button className="add-cart-btn" onClick={handleAddToCart}>
                      Add to Cart
                    </button>
                   <div className="trends-icon" onClick={handleWishlistClick}>
      {isInWishlist ? <FaHeart color="red" /> : <FaRegHeart />}
    </div>
<div className="trends-icon" onClick={handleAddToCompare}>
  <FaBalanceScale />
</div>

                  </div>
                </div>

                {/* Share */}
              {/* Share */}
<div className="share-box">
  <p className="share-head">Share:</p>
  <div className="share-icons">
    {(() => {
      const slugify = (text) =>
        text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "");

      const productSlug = slugify(product.name);
      const productUrl = `${window.location.origin}/product/${productSlug}-${product._id}`;
      const encodedUrl = encodeURIComponent(productUrl);
      const encodedName = encodeURIComponent(product.name);

      const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
      const whatsappShare = `https://wa.me/?text=${encodedName}%20${encodedUrl}`;

      return (
        <>
          <a
            href={facebookShare}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
          >
            <FaFacebook />
          </a>

          <a
            href={whatsappShare}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
          >
            <FaWhatsapp />
          </a>

          <FaInstagram
            title="Copy link for Instagram"
            style={{ cursor: "pointer" }}
            onClick={() => {
              navigator.clipboard.writeText(productUrl);
              toast.success("Product link copied! Paste it on Instagram.");
            }}
          />
        </>
      );
    })()}
  </div>
</div>


                {/* Policy */}
                <div className="policy-box">
                  <div className="policy-item">
                    <FaShieldAlt className="policy-icon" />
                    <div>
                      <strong>Security Policy</strong>
                      <p>Your data and payment are 100% secure.</p>
                    </div>
                  </div>

                  <div className="policy-item">
                    <FaTruck className="policy-icon" />
                    <div>
                      <strong>Delivery Policy</strong>
                      <p>Fast and reliable delivery to your doorstep.</p>
                    </div>
                  </div>

                  <div className="policy-item">
                    <FaUndo className="policy-icon" />
                    <div>
                      <strong>Return Policy</strong>
                      <p>Easy returns within 7 days of delivery.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="bottom-tabs">
            <div className="tab-headers">
              {["description", "specifications", "reviews"].map((tab) => (
                <span
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </span>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === "description" && <p>{product.description}</p>}
              {activeTab === "specifications" && (
                <div className="product-details-tab">
                  {product.specifications && (
                    <ul className="specifications-list">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <li key={key}>
                          <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{" "}
                          {value || "N/A"}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
{activeTab === "reviews" && (
  <div className="reviews-tab">
    {/* Ratings Summary Section - only show if there are real reviews */}
    {product.starRating > 0 && reviews.length > 0 && (
      <div className="ratings-summary">
        <div className="ratings-left">
          <div className="ratings-heading">RATINGS</div>
          <div className="overall-rating">
            <span className="rating-number">
              {product.starRating?.toFixed(1)}
            </span>
            <FaStar className="overall-star" />
          </div>
          <div className="verified-buyers">{reviews.length} Verified Buyers</div>
        </div>

        <div className="ratings-right">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length;
            const percent = reviews.length ? (count / reviews.length) * 100 : 0;

            return (
              <div key={star} className="star-row">
                <span className="star-label">
                  {star} <FaStar color="#ccc" size={12} />
                </span>

                <div className="star-bar-container">
                  <div
                    className={`star-bar star-bar-${star}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <span className="star-count">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    )}

    {/* Review List */}
    {reviews.length > 0 ? (
      reviews.map((r) => (
        <div key={r._id} className="review-item">
          <div className="review-body">
            <div className="review-rating">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < r.rating ? "filled" : ""} />
              ))}
            </div>
            <p className="review-comment">{r.comment}</p>
          </div>
          <div className="review-info">
            {r.userName} | {new Date(r.createdAt).toLocaleDateString()}
          </div>
        </div>
      ))
    ) : (
      <p>No reviews yet. Be the first to write one!</p>
    )}
  </div>
)}






            </div>
          </div>
        </div>
      </div>

      {modalProduct && (
        <EyeModal product={modalProduct} onClose={closeEyeModal} />
      )}
    </div>
    </>
  );
};

export default Productdetail;
