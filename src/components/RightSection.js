import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaEye,
  FaRegHeart,
  FaBalanceScale,
  FaRegSquare,
  FaListUl,
  FaHeart,
  FaStar, FaStarHalfAlt, FaRegStar
} from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import EyeModal from "./EyeModal";
import "./TrendingProducts.css";
import "./RightSection.css";
import { useWishlist } from "./WishListContext";
import { useCart } from "./CartContext";
import { toast } from "react-toastify";
import { useCompare } from "./CompareContext";

const API = process.env.REACT_APP_APIURL;

const RightSection = ({ selectedSort, setSelectedSort, selectedCategoryFilter, selectedSubcategoryFilter,priceRange,selectedRating, selectedBadge,   selectedAvailability  }) => {
  const [modalProduct, setModalProduct] = useState(null);
  const [isListView, setIsListView] = useState(false);
  const [subcategories, setSubcategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedSub, setSelectedSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const { wishlist, addToWishlist } = useWishlist();
const { pdata, addToCart } = useCart();
const { addToCompare } = useCompare();
const STAR_COLOR = "#FF9800";
const [mostlyBoughtProducts, setMostlyBoughtProducts] = useState([]);
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
useEffect(() => {
  const fetchMostlyBoughtFromOrders = async () => {
    try {
      const res = await axios.get(`${API}/api/order`);
      const orders = res.data || [];

      const productCount = {};

      // Count how many times each product appears in all orders
      orders.forEach(order => {
        order.items.forEach(item => {
          if (!productCount[item.productId]) {
            productCount[item.productId] = { ...item, count: 0 };
          }
          productCount[item.productId].count += item.quantity;
        });
      });

      // Convert object to array and sort by count descending
      const sorted = Object.values(productCount)
        .sort((a, b) => b.count - a.count)
        .map(p => p.productId); // just keep productId for mapping later

      setMostlyBoughtProducts(sorted.slice(0, 3)); // top 3 mostly bought
    } catch (err) {
      console.error("Error computing mostly bought products:", err);
    }
  };

  fetchMostlyBoughtFromOrders();
}, []);



  const { categoryName } = useParams();
  const navigate = useNavigate();

  const itemsPerPage = 12;
  // 🔁 Listen for "resetFilters" event (when same category clicked again)
useEffect(() => {
  const resetHandler = () => {
    setSelectedSub(null);
    setFilteredProducts(allProducts.filter(
      (p) =>
        p.subcategory?.category?.name?.toLowerCase() ===
        categoryName?.toLowerCase()
    ));
    window.scrollTo(0, 0);
  };

  window.addEventListener("resetFilters", resetHandler);
  return () => window.removeEventListener("resetFilters", resetHandler);
}, [allProducts, categoryName]);


  // 🔹 Fetch subcategories (for refine search buttons)
useEffect(() => {
  const fetchSubcategories = async () => {
    try {
      const res = await axios.get(`${API}/api/subcategories`);
      const activeCategory = selectedCategoryFilter || categoryName;
      const filtered = res.data.filter(
        (sub) =>
          sub.category?.name?.toLowerCase() === activeCategory.toLowerCase()
      );
      setSubcategories(filtered);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

  if (categoryName || selectedCategoryFilter) fetchSubcategories();
}, [categoryName, selectedCategoryFilter]);


  // 🔹 Fetch all products once (instead of by category)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/api/products`);
        const withDiscount = res.data.map((prod) => {
          const discountPercent =
            prod.originalPrice && prod.discountedPrice
              ? Math.round(
                  ((prod.originalPrice - prod.discountedPrice) /
                    prod.originalPrice) *
                    100
                )
              : 0;
          return { ...prod, discountPercent };
        });
        setAllProducts(withDiscount);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 🔹 Filter products based on either sidebar filter OR categoryName
useEffect(() => {
  let filtered = [...allProducts];

  const activeCategory = selectedCategoryFilter || categoryName;

  if (activeCategory) {
    filtered = filtered.filter(
      (p) =>
        p.subcategory?.category?.name?.toLowerCase() ===
        activeCategory.toLowerCase()
    );
  }

  if (selectedSubcategoryFilter) {
    filtered = filtered.filter(
      (p) =>
        p.subcategory?.name?.toLowerCase() ===
        selectedSubcategoryFilter.toLowerCase()
    );
  }

  // Price Range
  if (priceRange && priceRange.length === 2) {
    filtered = filtered.filter(
      (p) => (p.discountedPrice || p.price) >= priceRange[0] &&
             (p.discountedPrice || p.price) <= priceRange[1]
    );
  }

  // Rating
if (selectedRating) {
  filtered = filtered.filter((p) => {
    const rating = Number(p.starRating || 0);

    if (selectedRating === 5) {
      return rating === 5;
    }

    if (selectedRating === 4) {
      return rating >= 4 && rating < 5;
    }

    if (selectedRating === 3) {
      return rating >= 3 && rating < 4;
    }

    return true;
  });
}
  // Badge
  if (selectedBadge) {
    filtered = filtered.filter(
      (p) =>
        p.badge &&
        p.badge.toLowerCase() === selectedBadge.toLowerCase()
    );
  }

  // ✅ Availability
  if (selectedAvailability) {
    if (selectedAvailability === "In Stock") {
      filtered = filtered.filter((p) => p.quantity > 0);
    } else if (selectedAvailability === "Out of Stock") {
      filtered = filtered.filter((p) => p.quantity <= 0);
    }
  }

  setFilteredProducts(filtered);
  setSelectedSub(null);
  setCurrentPage(1);
}, [
  selectedCategoryFilter,
  selectedSubcategoryFilter,
  categoryName,
  allProducts,
  priceRange, 
  selectedRating, 
  selectedBadge,
  selectedAvailability, // ✅ add this!
]);



  // 🔹 Handle refine search by subcategory
  const handleSubcategoryClick = (sub) => {
    setSelectedSub(sub.name);
    const filtered = allProducts.filter(
      (p) =>
        p.subcategory?.name?.toLowerCase() === sub.name.toLowerCase() &&
        p.subcategory?.category?.name?.toLowerCase() ===
          (selectedCategoryFilter || categoryName)?.toLowerCase()
    );
    setFilteredProducts(filtered);
  };

  // 🔹 Sorting
  useEffect(() => {
    let sorted = [...filteredProducts];
    switch (selectedSort) {
      case "Name A to Z":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "Name Z to A":
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "Price low to high":
        sorted.sort((a, b) => a.discountedPrice - b.discountedPrice);
        break;
      case "Price high to low":
        sorted.sort((a, b) => b.discountedPrice - a.discountedPrice);
        break;
        case "Best Sellers":
  const topMostlyBought = mostlyBoughtProducts
    .map(id => filteredProducts.find(p => p._id === id))
    .filter(Boolean); // remove missing

  const badgeProducts = filteredProducts.filter(
    p => p.badge?.toLowerCase() === "best seller" &&
         !topMostlyBought.find(mp => mp._id === p._id)
  );

  sorted = [...topMostlyBought.slice(0, 3), ...badgeProducts.slice(0, 2)];
  break;
      default:
        break;
    }
    setFilteredProducts(sorted);
  }, [selectedSort]);

  // 🔹 Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const openEyeModal = (product) => setModalProduct(product);
  const closeEyeModal = () => setModalProduct(null);
  const handleWishlistClick = async (e, prod) => {
  e.stopPropagation(); // ⛔ prevent product navigation

  if (!pdata || !pdata._id) {
    toast.info("Please login to add to wishlist");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  const productToWishlist = {
    productId: prod._id.toString(),
    name: prod.name,
    image: prod.image?.startsWith("http")
      ? prod.image
      : `${API}${prod.image}`,
    price: prod.discountedPrice || prod.originalPrice,
  };

  const result = await addToWishlist(productToWishlist);

  if (result.success) {
    toast.success("Added to wishlist!");
  } else if (result.reason === "already_exists") {
    toast.info("Already in your wishlist");
  }
};
const isInWishlist = (prodId) =>
  wishlist.some((i) => String(i.productId) === String(prodId));
const handleAddToCompare = (e, prod) => {
  e.stopPropagation(); // prevent navigation to product page

  const productToCompare = {
    _id: prod._id,
    name: prod.name,
    image: prod.image?.startsWith("http")
      ? prod.image
      : `${API}${prod.image}`,
    originalPrice: prod.originalPrice,
    discountedPrice: prod.discountedPrice,
    discountPercent: prod.discountPercent || 0,
    specifications: prod.specifications || {},
    category: prod.subcategory?.category?.name || "N/A",
  };

  addToCompare(productToCompare);
};
const SharpStar = ({ filled, half, size = 16, color = "#FF9800" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      
    >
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
const ProductSkeleton = ({ isListView }) => (
  <div className="trends-product-card-wrapper">
    <div className={`trends-product-card skeleton-card`}>
      {/* Image */}
      <div className="skeleton-img" />

      {/* Info */}
      <div
        className={`trends-product-info ${
          isListView ? "list-info-layout" : ""
        }`}
      >
        <div className="skeleton-line short" />
        <div className="skeleton-line" />
        <div className="skeleton-line price" />
      </div>
    </div>
  </div>
);
const handleAddToCart = async (e, prod, qty = 1) => {
  e.stopPropagation(); // prevent card navigation

  if (!pdata || !pdata._id) {
    toast.info("Please login to add to cart");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  if (prod.quantity <= 0) {
    toast.error("Product is out of stock");
    return;
  }

  const productToAdd = {
    productId: prod._id,
    name: prod.name,
    image: prod.image?.startsWith("http") ? prod.image : `${API}${prod.image}`,
    price: prod.discountedPrice || prod.price,
    quantity: qty,
  };

  const success = await addToCart(productToAdd);
  success ? toast.success("Added to cart!") : toast.error("Failed to add product");
};







  return (
    <div className="products-main">
      {/* Banner */}
      <img
        src={`/images/fruits.jpg`}
        alt={categoryName}
        className="main-banner"
      />
      <p className="banner-desc">
        Explore our premium {categoryName} collection. Fresh, organic, and carefully selected for you.
      </p>

      {/* Refine Search */}
      <h4 className="refine-heading">Refine Search</h4>
      <div className="refine-buttons">
        {subcategories.length > 0 ? (
          subcategories.map((sub) => (
            <button
              key={sub._id}
              className={`refine-btn ${selectedSub === sub.name ? "active" : ""}`}
              onClick={() => handleSubcategoryClick(sub)}
            >
              {sub.name}
            </button>
          ))
        ) : (
          <p style={{ color: "#888", fontSize: "14px" }}>
            No subcategories available.
          </p>
        )}
      </div>

      {/* Sorting Bar */}
      <div className="products-sort-bar">
        <div className="view-icons">
          <FaRegSquare
            className={!isListView ? "active" : ""}
            onClick={() => setIsListView(false)}
          />
          <FaListUl
            className={isListView ? "active" : ""}
            onClick={() => setIsListView(true)}
          />
        </div>
        <div className="products-count">
          There are {filteredProducts.length} products
        </div>
        <div className="sort-box">
          <label>Sort By:</label>
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            {[
              "Relevance",
              "Best Sellers",
              "Name A to Z",
              "Name Z to A",
              "Price low to high",
              "Price high to low",
            ].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid/List */}
      <div className="right-section-products">
      <div
        className={`product-container ${
          isListView ? "list-view" : "grid-view"
        }`}
      >
     {loading ? (
  Array.from({ length: itemsPerPage }).map((_, i) => (
    <ProductSkeleton key={i} isListView={isListView} />
  ))
) : currentProducts.length > 0 ? (
          currentProducts.map((prod) => (
            
           <div
  key={prod._id}
  className="trends-product-card-wrapper"
  style={{ position: "relative" }} // make it relative for overlay
>
              <div
                className="trends-product-card"
              onClick={() =>
  navigate(`/product/${slugify(prod.name)}-${prod._id}`)
}
                style={{ cursor: "pointer" }}
              >
                {/* Badges */}
            {/* Badges */}
{/* Badges */}
{/* First Badge (original badge stays) */}
{prod.badge && (
  <div className="trends-badge trends-new-badge">
    {prod.badge}
  </div>
)}

{/* Second Badge: discount or out of stock */}
{prod.quantity <= 0 ? (
  <div className="trends-badge trends-offer-badge">
    Out of Stock
  </div>
) : (
  prod.discountPercent > 0 && (
    <div className="trends-badge trends-offer-badge">
      {prod.discountPercent}% OFF
    </div>
  )
)}




                {/* Images */}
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

  {prod.relatedImages?.length > 0 && (
    <img
      src={
        prod.relatedImages[0].startsWith("http")
          ? prod.relatedImages[0]
          : `${API}${prod.relatedImages[0]}`
      }
      alt={`${prod.name} alternate`}
      className="hover-img"
    />
  )}
</div>

                </div>

                {/* Hover Icons */}
                {/* Hover Icons */}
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
  {isInWishlist(prod._id) ? (
    <FaHeart color="red" />  // ← filled heart
  ) : (
    <FaRegHeart color="#333" /> // optional: gray for non-wishlist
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

              {/* Product Info (GRID + LIST) */}
              <div
                className={`trends-product-info ${
                  isListView ? "list-info-layout" : ""
                }`}
              >
                {isListView ? (
                  <>
                    <div className="trends-product-name">{prod.name}</div>
                    <div className="trends-price">
                      ₹{prod.discountedPrice || prod.price}{" "}
                      {prod.originalPrice > prod.discountedPrice && (
                        <span className="trends-original">
                          ₹{prod.originalPrice}
                        </span>
                      )}
                    </div>
<div className="trends-rating">
  {renderStars(prod.starRating)}
</div>


                    <p className="trends-description">
                      {prod.description ||
                        `Fresh and delicious ${prod.name} perfect for daily meals.`}
                    </p>
                    <div className="trends-actions-row">
  <div
  className="trends-add-to-cart"
  onClick={(e) => handleAddToCart(e, prod, 1)}
  style={{ cursor: prod.quantity > 0 ? "pointer" : "not-allowed" }}
>
  {prod.quantity > 0 ? "ADD TO CART" : "OUT OF STOCK"}
</div>
                     {prod.quantity > 0 && (
  <div className="trends-hover-icons list-icons">
    <div
      className="trends-icon"
      onClick={() => openEyeModal(prod)}
    >
      <FaEye />
    </div>
    <div
      className="trends-icon"
      onClick={(e) => handleWishlistClick(e, prod)}
    >
      {isInWishlist(prod._id) ? (
        <FaRegHeart color="red" />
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
                  </>
                ) : (
                  <>
                    <div className="trends-info-top">
  <div className="trends-rating">
  {renderStars(prod.starRating)}
</div>

                      <div className="trends-product-name">{prod.name}</div>
                    </div>

                    <div className="trends-price-wrapper">
                      <div className="trends-price">
                        ₹{prod.discountedPrice || prod.price}{" "}
                        {prod.originalPrice > prod.discountedPrice && (
                          <span className="trends-original">
                            ₹{prod.originalPrice}
                          </span>
                        )}
                      </div>
<div
  className="trends-add-to-cart"
  onClick={(e) => handleAddToCart(e, prod, 1)}
  style={{ cursor: prod.quantity > 0 ? "pointer" : "not-allowed" }}
>
  {prod.quantity > 0 ? "ADD TO CART" : "OUT OF STOCK"}
</div>

                    </div>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <p style={{ padding: "20px" }}>No products found.</p>
        )}
      </div>
      </div>

      {/* Pagination */}
      {filteredProducts.length > 0 && (
        <div className="pagination-box">
          <div className="pagination-info">
            Showing {indexOfFirstItem + 1}–
            {Math.min(indexOfLastItem, filteredProducts.length)} of{" "}
            {filteredProducts.length} item(s)
          </div>
          <div className="pagination-buttons">
            {currentPage > 1 && (
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
              >
                &lt;
              </button>
            )}
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={`page-btn ${
                  currentPage === index + 1 ? "active" : ""
                }`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            {currentPage < totalPages && (
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
              >
                &gt;
              </button>
            )}
          </div>
        </div>
      )}

      {modalProduct && <EyeModal product={modalProduct} onClose={closeEyeModal} />}
    </div>
  );
};

export default RightSection;
