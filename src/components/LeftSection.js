import React, { useEffect, useState } from "react";
import { FaPlus, FaMinus, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const API= process.env.REACT_APP_APIURL;

const LeftSection = ({
  expanded,
  toggleExpand,
  categoryName,
  selectedCategoryFilter,
  setSelectedCategoryFilter,
  selectedSubcategoryFilter,
  setSelectedSubcategoryFilter,
  priceRange,
  setPriceRange,
  selectedRating,
  setSelectedRating,
  setSelectedBadge,
  selectedBadge,
  badges, 
  setBadges, 
    selectedAvailability,       
  setSelectedAvailability  
}) => {
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [filteredSubcategoriesHeader, setFilteredSubcategoriesHeader] = useState([]);
  const [filteredSubcategoriesSidebar, setFilteredSubcategoriesSidebar] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch subcategories
  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const res = await fetch(`${API}/api/subcategories`);
        const data = await res.json();
        setSubcategories(data);
      } catch (error) {
        console.error("Error fetching subcategories:", error);
      }
    };

    if (categoryName) fetchSubcategories();
  }, [categoryName]);

  // ✅ Fetch products and extract unique badges
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API}/api/products`);
        const data = await res.json();
        setProducts(data);

        // Extract unique badges from products
        const uniqueBadges = [
          ...new Set(
            data
              .map((p) => p.badge)
              .filter((badge) => badge && badge.trim() !== "")
          ),
        ];
        setBadges(uniqueBadges);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // ✅ Filter logic for subcategories
  useEffect(() => {
    if (!categoryName || subcategories.length === 0) {
      setFilteredSubcategoriesHeader([]);
      return;
    }

    const filtered = subcategories.filter(
      (sub) => sub.category?.name?.toLowerCase() === categoryName.toLowerCase()
    );
    setFilteredSubcategoriesHeader(filtered);
  }, [categoryName, subcategories]);

  useEffect(() => {
    const activeCategory = selectedCategoryFilter || categoryName;

    if (!activeCategory || subcategories.length === 0) {
      setFilteredSubcategoriesSidebar([]);
      return;
    }

    const filtered = subcategories.filter(
      (sub) => sub.category?.name?.toLowerCase() === activeCategory.toLowerCase()
    );

    setFilteredSubcategoriesSidebar(filtered);
  }, [selectedCategoryFilter, categoryName, subcategories]);
  const renderSharpStars = (rating, size = 14) => {
  return [...Array(5)].map((_, i) => (
    <svg
      key={i}
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <path
        fill={i < rating ? "#FF9800" : "#ddd"}
        d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22
           12 18.56 5.82 22 7 14.14l-5-4.87
           6.91-1.01z"
      />
    </svg>
  ));
};
useEffect(() => {
  const fetchBestSellers = async () => {
    try {
      // 1️⃣ Get all orders
      const ordersRes = await fetch(`${API}/api/order`);
      const ordersData = await ordersRes.json();

      if (!ordersData || !Array.isArray(ordersData)) return;

      // 2️⃣ Count quantities for each product
      const productCountMap = {}; // { productId: totalQuantity }
      ordersData.forEach(order => {
        order.items.forEach(item => {
          productCountMap[item.productId] = (productCountMap[item.productId] || 0) + item.quantity;
        });
      });

      // 3️⃣ Sort products by quantity sold (mostly bought)
      const topProducts = Object.entries(productCountMap)
        .sort((a, b) => b[1] - a[1]) // descending
        .map(([productId]) => products.find(p => p._id === productId))
        .filter(Boolean); // remove nulls

      // 4️⃣ Filter products with badge "Best Seller"
      const badgeProducts = products.filter(p => p.badge === "Best Seller");

      // 5️⃣ Combine topProducts (max 3) + badgeProducts (max 2) to make 5
      let finalList = topProducts.slice(0, 3);

      if (finalList.length < 5) {
        const remaining = 5 - finalList.length;
        // Avoid duplicates
        const badgeToAdd = badgeProducts.filter(p => !finalList.some(f => f._id === p._id)).slice(0, remaining);
        finalList = [...finalList, ...badgeToAdd];
      }

      setBestSellerProducts(finalList);
    } catch (err) {
      console.error("Error fetching best sellers:", err);
    }
  };

  if (products.length > 0) fetchBestSellers();
}, [products]);


  return (
    <div className="products-sidebar">
      {/* Category Section */}
      <div className="filter-box">
        <div className="filter-header">{categoryName}</div>

        {filteredSubcategoriesHeader.length > 0 ? (
          <ul className="filter-list">
            {filteredSubcategoriesHeader.map((sub) => {
              const subProducts = products.filter(
                (p) => p.subcategory?.name === sub.name
              );

              return (
                <li key={sub._id} className={expanded[sub.name] ? "open" : ""}>
                  <div
                    className="filter-toggle"
                    onClick={() => toggleExpand(sub.name)}
                  >
                    {sub.name}
                    {expanded[sub.name] ? <FaMinus /> : <FaPlus />}
                  </div>

             <ul className="sub-list">
  {expanded[sub.name] &&
    (subProducts.length > 0 ? (
      subProducts.map((prod) => (
        <li
          key={prod._id}
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/product/${prod._id}`)}
        >
          {prod.name}
        </li>
      ))
    ) : (
      <li style={{ fontSize: "13px", color: "#777" }}>
        No products found.
      </li>
    ))}
</ul>

                </li>
              );
            })}
          </ul>
        ) : (
          <p style={{ padding: "10px", color: "#777" }}>
            No subcategories found.
          </p>
        )}
      </div>

      {/* Filter By */}
      <div className="filter-box">
        <div className="filter-header">Filter By</div>

        {/* Category */}
        <div className="filter-section">
          <p className="filter-subtitle">Category</p>
{["Fruits", "Vegetables", "Multigrain", "Snacks", "Beverages"].map(
  (cat) => (
    <label key={cat}>
      <input
        type="radio"
        name="category"
        checked={selectedCategoryFilter === cat}
        onChange={() => {
          setSelectedCategoryFilter(cat); // ✅ update selected category
          setSelectedSubcategoryFilter(""); // ✅ reset subcategory
        }}
      />{" "}
      {cat}
    </label>
  )
)}
        </div>

        {/* Subcategory */}
        <div className="filter-section">
          <p className="filter-subtitle">Subcategory</p>
          {filteredSubcategoriesSidebar.map((sub) => (
            <label key={sub._id}>
              <input
                type="radio"
                name="subcategory"
                checked={selectedSubcategoryFilter === sub.name}
                onChange={() => setSelectedSubcategoryFilter(sub.name)}
              />{" "}
              {sub.name}
            </label>
          ))}
        </div>

        {/* Price Range */}
        <div className="filter-section">
          <p className="filter-subtitle">Price Range</p>
          <span style={{ color: "#000", fontWeight: "500", fontSize: "13px" }}>
            ₹{priceRange[0]} – ₹{priceRange[1]}
          </span>
          <input
            type="range"
            min="10"
            max="5000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([10, Number(e.target.value)])}
            className="range-slider"
          />
        </div>

        {/* Star Rating */}
        <div className="filter-section">
          <p className="filter-subtitle">Star Rating</p>
          {[5, 4, 3].map((rating) => (
            <label
              key={rating}
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={selectedRating === rating}
                onChange={() => setSelectedRating(rating)}
              />
         <span style={{ display: "flex", alignItems: "center" }}>
  {renderSharpStars(rating, 14)}
</span>

              <span style={{ fontSize: "13px", color: "#444" }}></span>
            </label>
          ))}
        </div>

        {/* Availability */}
  <div className="filter-section">
  <p className="filter-subtitle">Availability</p>
  {["In Stock", "Out of Stock"].map((status) => (
    <label key={status}>
      <input
        type="radio"
        name="availability"
        checked={selectedAvailability === status}
        onChange={() => setSelectedAvailability(status)}
      />{" "}
      {status}
    </label>
  ))}
</div>


        {/* ✅ Badge / Tags (Extracted from Products) */}
        <div className="filter-section">
          <p className="filter-subtitle">Badge</p>
          {badges.length > 0 ? (
            badges.map((badge) => (
              <label key={badge}>
                <input
                  type="radio"
                  name="badge"
                  checked={selectedBadge === badge}
                  onChange={() => setSelectedBadge(badge)}
                />{" "}
                {badge}
              </label>
            ))
          ) : (
            <p style={{ fontSize: "13px", color: "#777" }}>No badges found.</p>
          )}
        </div>
      </div>

      {/* Best Sellers */}
   <div className="filter-box">
  <div className="filter-header">Best Sellers</div>
  {bestSellerProducts.length > 0 ? (
    bestSellerProducts.map((item) => (
      <div
        key={item._id}
        className="best-seller-item"
        style={{ cursor: "pointer" }}
        onClick={() => navigate(`/product/${item._id}`)}
      >
        <img src={item.image || "/images/default.jpg"} alt={item.name} />
        <div>
          <p className="bs-name">{item.name}</p>
          <div className="bs-price-rating">
            <span>₹{item.discountedPrice || item.originalPrice}</span>
            <span className="stars" style={{ display: "flex" }}>
              {renderSharpStars(item.starRating || 0, 13)}
            </span>
          </div>
        </div>
      </div>
    ))
  ) : (
    <p style={{ padding: "10px", color: "#777" }}>No best sellers found.</p>
  )}
</div>


      <div className="sidebar-banner">
        <img src="/images/sidebar_banner.jpg" alt="Banner" />
      </div>
    </div>
  );
};

export default LeftSection;
