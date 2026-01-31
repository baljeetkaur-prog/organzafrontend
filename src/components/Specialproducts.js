import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./Specialproducts.css";
import { FaEye, FaRegHeart, FaBalanceScale } from "react-icons/fa";
import EyeModal from "./EyeModal";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "./WishListContext";
import { useCompare } from "./CompareContext";
import { useCart } from "./CartContext";
import { toast } from "react-toastify";
import { FaHeart } from "react-icons/fa";

const API= process.env.REACT_APP_APIURL;

/* ✅ Categories FIRST */
const CATEGORIES = [
  "Fruits",
  "Vegetables",
  "Multigrain",
  "Beverages",
  "Breads",
  "Snacks",
];

const Specialproducts = () => {
 const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);
  const [activeArrow, setActiveArrow] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);
  const [cardWidth, setCardWidth] = useState(250);
  const [maxStart, setMaxStart] = useState(0);
        const SkeletonCard = () => (
  <div className="trends-product-card-wrapper">
    <div className="trends-product-card skeleton-card">
      <div className="skeleton-img" />
      <div className="skeleton-info">
        <div className="skeleton-line short" />
        <div className="skeleton-line" />
        <div className="skeleton-line price" />
      </div>
    </div>
  </div>
);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const navigate = useNavigate();
  const { wishlist, addToWishlist } = useWishlist();
  const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const { addToCompare } = useCompare();
const { pdata, addToCart } = useCart();
const isInWishlist = (prodId) =>
  wishlist.some((i) => String(i.productId) === String(prodId));
const handleWishlistClick = async (e, prod) => {
  e.stopPropagation();

  if (!pdata || !pdata._id) {
    toast.info("Please login to add to wishlist");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  const productToWishlist = {
    productId: prod.id.toString(),
    name: prod.name,
    image: prod.image,
    price: prod.discountedPrice || prod.price,
  };

  const result = await addToWishlist(productToWishlist);

  if (result.success) {
    toast.success("Added to wishlist!");
  } else if (result.reason === "already_exists") {
    toast.info("Already in your wishlist");
  }
};
const handleAddToCompare = (e, prod) => {
  e.stopPropagation();

  const productToCompare = {
    _id: prod.id,
    name: prod.name,
    image: prod.image,
    originalPrice: prod.price,
    discountedPrice: prod.discountedPrice,
    discountPercent: parseInt(prod.discount),
    specifications: {},
    category: prod.category,
  };

  addToCompare(productToCompare);
};


  const wrapperRef = useRef(null);
        const handleShowMore = () => {
  navigate(`/products?category=${activeCategory}`);
};
const handleAddToCart = async (e, prod, qty = 1) => {
  e.stopPropagation(); // prevent card click navigation

  if (!pdata || !pdata._id) {
    toast.info("Please login to add to cart");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  const productToAdd = {
    productId: prod.id,
    name: prod.name,
    image: prod.image?.startsWith("http") ? prod.image : `${API}${prod.image}`,
    price: prod.discountedPrice || prod.price,
    quantity: qty,
  };

  const success = await addToCart(productToAdd);
  success ? toast.success("Added to cart!") : toast.error("Failed to add product");
};

useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/products`);
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch products error:", err);
    } finally {
      setLoading(false);
    }
  };
  fetchProducts();
}, []);


  /* ✅ SAME FILTER LOGIC (real data) */
  const filteredProducts = products
    .filter(
      (p) => p.subcategory?.category?.name === activeCategory
    )
    .slice(0, 10)
    .map((p) => {
      const discountPercent = Math.round(
        ((p.originalPrice - p.discountedPrice) / p.originalPrice) * 100
      );
      




return {
  _id: p._id,
  id: p._id,
  name: p.name,
  image: p.image,
  hoverImage: p.relatedImages?.[0] || p.image,
  relatedImages: p.relatedImages || [],
  price: p.originalPrice,
  originalPrice: p.originalPrice,
  discountedPrice: p.discountedPrice,
  discountPercent,
  discount: `${discountPercent}%`,
  badge: p.badge,
  starRating: p.starRating || 0,
  quantity: p.quantity ?? 0,
  category: activeCategory,
  description: p.description, // ✅ ADD THIS
};
    });

  /* ✅ Responsive layout (UNCHANGED) */
  useEffect(() => {
    const updateLayout = () => {
      const wrapperWidth = wrapperRef.current?.clientWidth || window.innerWidth;
      let cardW = 250;

      if (window.innerWidth <= 768) cardW = wrapperWidth / 2;
      else if (window.innerWidth <= 992) cardW = wrapperWidth / 3;
      else cardW = wrapperWidth / 5;

      setCardWidth(cardW);

      const totalWidth = filteredProducts.length * cardW;
      const overflow = Math.max(totalWidth - wrapperWidth, 0);
      setMaxStart(Math.ceil(overflow / cardW));
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [filteredProducts]);

  /* ✅ Slider controls */
  const slideLeft = () => startIndex > 0 && setStartIndex((p) => p - 1);
  const slideRight = () =>
    startIndex < maxStart ? setStartIndex((p) => p + 1) : setStartIndex(0);

  const openEyeModal = (product) => setModalProduct(product);
  const closeEyeModal = () => setModalProduct(null);
  const SharpStar = ({ filled, half, size = 16, color = "#FF9800" }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {half ? (
        <>
          <defs>
            <linearGradient id="halfGrad">
              <stop offset="50%" stopColor={color} />
              <stop offset="50%" stopColor="#ccc" />
            </linearGradient>
          </defs>
          <path
            fill="url(#halfGrad)"
            d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22
               12 18.56 5.82 22 7 14.14l-5-4.87
               6.91-1.01z"
          />
        </>
      ) : (
        <path
          fill={filled ? color : "#ccc"}
          d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22
             12 18.56 5.82 22 7 14.14l-5-4.87
             6.91-1.01z"
        />
      )}
    </svg>
  );
};

const renderStars = (rating = 0) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<SharpStar key={i} filled />);
    else if (rating >= i - 0.5) stars.push(<SharpStar key={i} half />);
    else stars.push(<SharpStar key={i} />);
  }
  return stars;
};


  return (
    <section className="trends-section">
      <div className="trends-content-wrapper">
        <h2 className="specialp-heading">Popular Products</h2>

        {/* Category Tabs */}
        <div className="trends-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`trends-tab-btn ${
                activeCategory === cat ? "active" : ""
              }`}
              onClick={() => {
                setActiveCategory(cat);
                setStartIndex(0);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Arrows */}
        <div className="trends-heading-line">
          <div className={`trends-line left-line ${activeArrow === "left" ? "active" : ""}`} />
          <div className="trends-diamond-container">
            <div
              className={`trends-diamond left-diamond ${activeArrow === "left" ? "active" : ""}`}
              onClick={slideLeft}
              onMouseEnter={() => setActiveArrow("left")}
              onMouseLeave={() => setActiveArrow(null)}
            >
              <span>&lt;</span>
            </div>
            <div
              className={`trends-diamond right-diamond ${activeArrow === "right" ? "active" : ""}`}
              onClick={slideRight}
              onMouseEnter={() => setActiveArrow("right")}
              onMouseLeave={() => setActiveArrow(null)}
            >
              <span>&gt;</span>
            </div>
          </div>
          <div className={`trends-line right-line ${activeArrow === "right" ? "active" : ""}`} />
        </div>

        {/* Slider */}
<div className="trends-product-slider-wrapper" ref={wrapperRef}>
  <div
    className="trends-product-slider-row"
    style={{
      transform: `translateX(-${startIndex * cardWidth}px)`,
      transition: "transform 0.5s ease",
    }}
  >
    {loading ? (
      Array.from({ length: 10 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))
    ) : (
      filteredProducts.map((prod) => (

              <div key={prod.id} className="trends-product-card-wrapper">
              <div
  className="trends-product-card"
  style={{ cursor: "pointer" }}
  onClick={() =>
    navigate(`/product/${slugify(prod.name)}-${prod.id}`)
  }
>
             {prod.badge && (
  <div className="trends-badge trends-new-badge">
    {prod.badge}
  </div>
)}
               {prod.quantity <= 0 ? (
  <div className="trends-badge trends-offer-badge">
    Out of Stock
  </div>
) : (
  <div className="trends-badge trends-offer-badge">
    {prod.discount}
  </div>
)}


                  <div className="trends-product-image-wrapper">
                    <div className="trends-product-image">
                      <img src={prod.image} alt={prod.name} className="main-img" />
                      <img src={prod.hoverImage} alt="" className="hover-img" />
                    </div>
                  </div>

{prod.quantity > 0 && (
  <div
    className="trends-hover-icons"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="trends-icon" onClick={() => openEyeModal(prod)}>
      <FaEye />
    </div>

    <div
      className="trends-icon"
      onClick={(e) => handleWishlistClick(e, prod)}
    >
      {isInWishlist(prod.id) ? (
        <FaHeart color="red" />
      ) : (
        <FaRegHeart />
      )}
    </div>

    <div
      className="trends-icon"
      onClick={(e) => handleAddToCompare(e, prod)}
    >
      <FaBalanceScale />
    </div>
  </div>
)}

                </div>

                <div className="trends-product-info">
                   <div className="trends-rating">
    {renderStars(prod.starRating)}
  </div>
                  <div className="trends-product-name">{prod.name}</div>
                  <div className="trends-price-wrapper">
                    <div className="trends-price">
                      ₹{prod.discountedPrice}
                      <span className="trends-original">
                        ₹{prod.price}
                      </span>
                    </div>
<div
  className="trends-add-to-cart"
  onClick={(e) => prod.quantity > 0 && handleAddToCart(e, prod, 1)}
  style={{ cursor: prod.quantity > 0 ? "pointer" : "not-allowed" }}
>
  {prod.quantity > 0 ? "ADD TO CART" : "OUT OF STOCK"}
</div>


                  </div>
                </div>
              </div>
             ))
    )}
  </div>
</div>


        {modalProduct && (
          <EyeModal product={modalProduct} onClose={closeEyeModal} />
        )}
        {/* Show More Button */}
<div style={{ textAlign: "center", marginTop: "30px" }}>
  <button
    className="trends-tab-btn active"
    onClick={handleShowMore}
  >
    Show More
  </button>
</div>

      </div>
    </section>
  );
};

export default Specialproducts;
