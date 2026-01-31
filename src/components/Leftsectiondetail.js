import React, { useEffect, useState } from "react";
import { FaPlus, FaMinus, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // <-- Import useNavigate
import axios from "axios";

const API= process.env.REACT_APP_APIURL;

const LeftSectionDetail = ({ product }) => {
  const navigate = useNavigate(); // <-- Initialize navigate
  const [categoryName, setCategoryName] = useState("");
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredSubcategories, setFilteredSubcategories] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [bestSellerProducts, setBestSellerProducts] = useState([]);

  // ✅ 1. Get category name directly from populated product data
  useEffect(() => {
    if (product?.subcategory?.category?.name) {
      setCategoryName(product.subcategory.category.name);
    } else {
      setCategoryName("Unknown Category");
    }
  }, [product]);

  // ✅ 2. Fetch all subcategories
  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const res = await axios.get(`${API}/api/subcategories`);
        setSubcategories(res.data);
      } catch (error) {
        console.error("Error fetching subcategories:", error);
      }
    };
    fetchSubcategories();
  }, []);

  // ✅ 3. Fetch all products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API}/api/products`);
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  // ✅ 4. Filter subcategories belonging to the current category
  useEffect(() => {
    if (!product?.subcategory?.category?._id || subcategories.length === 0) return;

    const categoryId = product.subcategory.category._id;
    const filtered = subcategories.filter(
      (sub) => sub.category?._id === categoryId
    );
    setFilteredSubcategories(filtered);
  }, [product, subcategories]);

  // ✅ 5. Auto-expand current subcategory
  useEffect(() => {
    if (product?.subcategory?.name) {
      setExpanded((prev) => ({ ...prev, [product.subcategory.name]: true }));
    }
  }, [product]);

  // ✅ 6. Toggle expand/collapse
  const toggleExpand = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };
  useEffect(() => {
  const fetchBestSellers = async () => {
    try {
      // 1️⃣ Get all orders
      const ordersRes = await axios.get(`${API}/api/order`);
      const ordersData = ordersRes.data;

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
        .filter(Boolean);

      // 4️⃣ Filter products with badge "Best Seller"
      const badgeProducts = products.filter(p => p.badge === "Best Seller");

      // 5️⃣ Combine topProducts (max 3) + badgeProducts (max 2) to make 5
      let finalList = topProducts.slice(0, 3);

      if (finalList.length < 5) {
        const remaining = 5 - finalList.length;
        const badgeToAdd = badgeProducts
          .filter(p => !finalList.some(f => f._id === p._id))
          .slice(0, remaining);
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
        <div className="filter-header">{categoryName || "Loading..."}</div>

        {filteredSubcategories.length > 0 ? (
          <ul className="filter-list">
            {filteredSubcategories.map((sub) => {
              const subProducts = products.filter(
                (p) => p.subcategory?._id === sub._id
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
                            style={{
                              color: prod._id === product._id ? "#7ab831" : "#333",
                              fontWeight: prod._id === product._id ? "bold" : "normal",
                              cursor: "pointer",
                            }}
                            onClick={() => navigate(`/product/${prod._id}`)} // <-- Navigate on click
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
              {[...Array(5)].map((_, j) => (
                <FaStar
                  key={j}
                  className={j < (item.starRating || 0) ? "filled" : ""}
                  size={13}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    ))
  ) : (
    <p style={{ padding: "10px", color: "#777" }}>No best sellers found</p>
  )}
</div>


      {/* Banner */}
      <div className="sidebar-banner">
        <img src="/images/sidebar_banner.jpg" alt="Banner" />
      </div>
    </div>
  );
};

export default LeftSectionDetail;
