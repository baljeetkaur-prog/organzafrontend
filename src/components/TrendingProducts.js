import React, { useState, useRef, useEffect } from "react";
import "./TrendingProducts.css";
import { FaEye, FaBalanceScale, FaRegHeart } from "react-icons/fa";
import EyeModal from "./EyeModal";
import CartModal from "./CartModal";
import { useWishlist } from "./WishListContext";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaHeart } from "react-icons/fa";
import { useCompare } from "./CompareContext";

const TABS = ["Hot Deals", "Best Seller"];

const TrendingProducts = () => {
  const [activeTab, setActiveTab] = useState("Featured");
  const [startIndex, setStartIndex] = useState(0);
  const [activeArrow, setActiveArrow] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);
  const [cartProduct, setCartProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [products, setProducts] = useState([]);
  const { wishlist, addToWishlist } = useWishlist();
  const { addToCompare } = useCompare();
  
  const [mostlyBoughtProducts, setMostlyBoughtProducts] = useState([]);
  const API=process.env.REACT_APP_APIURL; 

const { pdata, addToCart } = useCart();
const navigate = useNavigate();
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const wrapperRef = useRef(null);
  const firstCardRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(0);
  const [visiblePerRow, setVisiblePerRow] = useState(5);

  

  // 🔹 Fetch products from backend
useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API}/api/products`);
      const data = await res.json();

      const sorted = data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setProducts(sorted);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);
const handleAddToCart = async (e, prod, qty = 1) => {
  e.stopPropagation(); // prevent card click navigation

  if (!pdata || !pdata._id) {
    toast.info("Please login to add to cart");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  const productToAdd = {
    productId: prod._id,
    name: prod.name,
    image: prod.image?.startsWith("http") ? prod.image : `${API}${prod.image}`,
    price: prod.discountedPrice || prod.originalPrice,
    quantity: qty,
  };

  const success = await addToCart(productToAdd);
  success ? toast.success("Added to cart!") : toast.error("Failed to add product");
};




  // 🔹 Responsive card sizing
  useEffect(() => {
    const updateMeasurements = () => {
      const isMobile = window.innerWidth <= 768;
      const gap = isMobile ? 6 : 20;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      requestAnimationFrame(() => {
        const wrapperWidth = wrapper.clientWidth;
        const cardW = (wrapperWidth - gap * (visiblePerRow - 1)) / visiblePerRow;
        setCardWidth(cardW + gap);
      });
    };

    const onResize = () => {
      if (window.innerWidth <= 768) setVisiblePerRow(2);
      else setVisiblePerRow(5);
      updateMeasurements();
    };

    if (window.innerWidth <= 768) setVisiblePerRow(2);
    else setVisiblePerRow(5);
    const t = requestAnimationFrame(updateMeasurements);

    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener("resize", onResize);
    };
  }, [visiblePerRow]);

  // Pagination / Slider


  const slideRight = () => setStartIndex((prev) => (prev < maxStart ? prev + 1 : prev));
  const slideLeft = () => setStartIndex((prev) => (prev > 0 ? prev - 1 : prev));

  const openEyeModal = (p) => setModalProduct(p);
  const closeEyeModal = () => setModalProduct(null);
  const openCartModal = (p) => setCartProduct(p);
  const closeCartModal = () => setCartProduct(null);

  // 🔹 Split products into 2 rows
// Replace firstRow & secondRow
const getRows = (productsList) => {
  const rows = [];
  if (productsList.length === 3) {
    rows.push(productsList.slice(0, 2)); // show first 2 in one row, skip 3rd
  } else if (productsList.length <= visiblePerRow) {
    rows.push(productsList.slice(0, productsList.length));
  } else if (productsList.length <= visiblePerRow * 2) {
    rows.push(productsList.slice(0, visiblePerRow));
    rows.push(productsList.slice(visiblePerRow, visiblePerRow * 2));
  } else {
    rows.push(productsList.slice(0, 24));
    rows.push(productsList.slice(24, 48));
  }
  return rows;
};

const rows = !loading ? getRows(products) : [];
const maxStart = rows.length
  ? Math.max(rows[0].length - visiblePerRow, 0)
  : 0;

  const translateX = startIndex * cardWidth;
  const isInWishlist = (prodId) =>
  wishlist.some((i) => String(i.productId) === String(prodId));
  const handleWishlistClick = async (e, prod) => {
  e.stopPropagation(); // prevent card click

  if (!pdata || !pdata._id) {
    toast.info("Please login to add to wishlist");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  const productToWishlist = {
    productId: prod._id.toString(),
    name: prod.name,
    image: prod.image,
    price: prod.discountedPrice || prod.originalPrice,
  };

  const result = await addToWishlist(productToWishlist);

  if (result.success) {
    toast.success("Added to wishlist!");
  } else if (result.reason === "already_exists") {
    toast.info("Already in your wishlist");
  }
};

const handleAddToCompare = (e, prod) => {
  e.stopPropagation(); // ⛔ prevent card click / navigation

  const productToCompare = {
    _id: prod._id,
    name: prod.name,
    image: prod.image,
    originalPrice: prod.originalPrice,
    discountedPrice: prod.discountedPrice,
    discountPercent:
      prod.originalPrice && prod.discountedPrice
        ? Math.round(
            ((prod.originalPrice - prod.discountedPrice) /
              prod.originalPrice) *
              100
          )
        : 0,
    specifications: prod.specifications || {},
    category: prod.subcategory?.category?.name || "N/A",
  };

  addToCompare(productToCompare);
};
useEffect(() => {
  const fetchMostlyBoughtFromOrders = async () => {
    try {
      const res = await fetch(`${API}/api/order`);
      const orders = await res.json();

      const productCount = {};

      orders.forEach(order => {
        order.items.forEach(item => {
          if (!productCount[item.productId]) {
            productCount[item.productId] = { ...item, count: 0 };
          }
          productCount[item.productId].count += item.quantity;
        });
      });

      const sorted = Object.values(productCount)
        .sort((a, b) => b.count - a.count)
        .map(p => p.productId);

      setMostlyBoughtProducts(sorted.slice(0, 3)); // top 3
    } catch (err) {
      console.error("Error fetching mostly bought products:", err);
    }
  };

  fetchMostlyBoughtFromOrders();
}, []);
const handleTabClick = (tab) => {
  setActiveTab(tab);
  setStartIndex(0);

  if (tab === "Best Seller") {
    const topMostlyBought = mostlyBoughtProducts
      .map(id => products.find(p => p._id === id))
      .filter(Boolean);

    const badgeProducts = products.filter(
      p => p.badge?.toLowerCase() === "best seller" &&
           !topMostlyBought.find(mp => mp._id === p._id)
    );

    const sorted = [...topMostlyBought, ...badgeProducts.slice(0, 2)];
    setProducts(sorted);

  } else if (tab === "Hot Deals") {
    // Calculate discount percentage for each product
    const productsWithDiscount = products.map(p => {
      const discountPercent = p.originalPrice && p.discountedPrice
        ? Math.round(((p.originalPrice - p.discountedPrice) / p.originalPrice) * 100)
        : 0;
      return { ...p, discountPercent };
    });

    // Sort by highest discount first
    const sorted = productsWithDiscount.sort((a, b) => b.discountPercent - a.discountPercent);

    setProducts(sorted);
  }
};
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
    if (rating >= i) {
      stars.push(<SharpStar key={i} filled />);
    } else if (rating >= i - 0.5) {
      stars.push(<SharpStar key={i} half />);
    } else {
      stars.push(<SharpStar key={i} />);
    }
  }
  return stars;
};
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






  return (
    <section className="trends-section">
      <div className="trends-content-wrapper">
        <h2 className="trends-heading">Trending Products</h2>

        {/* Arrows */}
        <div className="trends-heading-line">
          <div className={`trends-line left-line ${activeArrow === "left" ? "active" : ""}`}></div>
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
          <div className={`trends-line right-line ${activeArrow === "right" ? "active" : ""}`}></div>
        </div>

        {/* Tabs */}
        <div className="trends-tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`trends-tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Two Rows */}
    <div className="trends-product-slider-wrapper" ref={wrapperRef}>
  {loading ? (
    <div className="trends-product-slider-row">
      {Array.from({ length: visiblePerRow * 2 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  ) : (
    rows.map((row, rowIndex) => (
      <div
        key={rowIndex}
        className="trends-product-slider-row"
        style={{ transform: `translateX(-${translateX}px)` }}
      >

              {row.map((prod) => {
                const discountPercent =
                  prod.originalPrice && prod.discountedPrice
                    ? Math.round(
                        ((prod.originalPrice - prod.discountedPrice) /
                          prod.originalPrice) *
                          100
                      )
                    : 0;

                return (
                  <div
                    key={prod._id}
                    className="trends-product-card-wrapper"
                    ref={rowIndex === 0 ? firstCardRef : null}
                  >
                 <div
  className="trends-product-card"
  style={{ cursor: "pointer" }}
  onClick={() =>
    navigate(`/product/${slugify(prod.name)}-${prod._id}`)
  }
>
                      {/* Badges */}
                      {prod.badge && (
                        <div className="trends-badge trends-new-badge">{prod.badge}</div>
                      )}
                     {prod.quantity <= 0 ? (
  <div className="trends-badge trends-offer-badge">
    Out of Stock
  </div>
) : (
  discountPercent > 0 && (
    <div className="trends-badge trends-offer-badge">
      -{discountPercent}%
    </div>
  )
)}

                      {/* Image */}
<div className="trends-product-image-wrapper">
  <div
    className={`trends-product-image ${
      prod.relatedImages?.length ? "has-hover-img" : "single-img"
    }`}
  >
    <img
      src={
        prod.image?.startsWith("http")
          ? prod.image
          : `${API}${prod.image}`
      }
      alt={prod.name}
      className="main-img"
    />

    {/* If there are related images, show first on hover.
        If not, repeat main image to mimic hover effect */}
    <img
      src={
        prod.relatedImages?.length
          ? prod.relatedImages[0].startsWith("http")
            ? prod.relatedImages[0]
            : `${API}${prod.relatedImages[0]}`
          : prod.image?.startsWith("http")
          ? prod.image
          : `${API}${prod.image}`
      }
      alt={`${prod.name} hover`}
      className="hover-img"
    />
  </div>
</div>



                      {/* Hover Icons */}
                    {prod.quantity > 0 && (
  <div className="trends-hover-icons" onClick={(e) => e.stopPropagation()}>
    <div className="trends-icon" onClick={() => openEyeModal(prod)}>
      <FaEye />
    </div>
    <div className="trends-icon" onClick={(e) => handleWishlistClick(e, prod)}>
      {isInWishlist(prod._id) ? <FaHeart color="red" /> : <FaRegHeart />}
    </div>
    <div className="trends-icon" onClick={(e) => handleAddToCompare(e, prod)}>
      <FaBalanceScale />
    </div>
  </div>
)}
                    </div>

                    {/* Product Info */}
                    <div className="trends-product-info">
            <div className="trends-rating">{renderStars(prod.starRating)}</div>

                      <div className="trends-product-name">{prod.name}</div>

                      <div className="trends-price-wrapper">
                        <div className="trends-price">
                          ₹{prod.discountedPrice?.toFixed(2)}{" "}
                          <span className="trends-original">
                            ₹{prod.originalPrice?.toFixed(2)}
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
                );
              })}
            </div>
            ))
    )}
</div>


        {/* Modals */}
        {modalProduct && <EyeModal product={modalProduct} onClose={closeEyeModal} />}
        {cartProduct && <CartModal product={cartProduct} onClose={closeCartModal} />}
      </div>
    </section>
  );
};

export default TrendingProducts;