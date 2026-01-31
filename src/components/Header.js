import { useEffect, useState } from "react";
import {
  FaPhoneAlt,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";
import {
  FiMenu,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";
import { RiSearchLine } from "react-icons/ri";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";
import CurrencyLanguageBox from "./CurrencyLanguageBox";
import Cookies from "js-cookie";
import axios from "axios";
import { toast } from "react-toastify";
import { useCart } from "./CartContext";

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategory, setExpandedCategory] = useState(null);
const [searchResults, setSearchResults] = useState([]);
const [searchLoading, setSearchLoading] = useState(false);
const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
const location = useLocation();
const slugify = (text) => {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")           // Replace spaces with -
    .replace(/[^\w\-]+/g, "")       // Remove all non-word chars
    .replace(/\-\-+/g, "-")         // Replace multiple - with single -
    .replace(/^-+/, "")             // Trim - from start
    .replace(/-+$/, "");            // Trim - from end
};
useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);





  // CART CONTEXT
  const { cartdata, clearCart, pdata, setpdata } = useCart();
  const totalItems = cartdata.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const [user, setUser] = useState(null);

  // FALLBACK CATEGORY DATA
  const FALLBACK_CATEGORIES = [
    { name: "Fruits" },
    { name: "Vegetables" },
    {name: "Multigrain"}, 
    { name: "Beverages" },
    { name: "Breads" },
    { name: "Snacks" },
  ];

  const FALLBACK_SUBCATEGORIES = [
    { name: "Fresh Fruits", category: { name: "Fruits" } },
    { name: "Dry Fruits", category: { name: "Fruits" } },
    { name: "Seasonal Fruits", category: { name: "Fruits" } },
    { name: "Organic Fruits", category: { name: "Fruits" } },
    { name: "Leafy Vegetables", category: { name: "Vegetables" } },
    { name: "Root Vegetables", category: { name: "Vegetables" } },
    { name: "Frozen Vegetables", category: { name: "Vegetables" } },
    { name: "Whole Grains", category: { name: "Multigrain" } },
    { name: "Mixed Grains", category: { name: "Multigrain" } },
    { name: "Energy Drinks", category: { name: "Beverages" } },
    { name: "Soft Drinks", category: { name: "Beverages" } },
    { name: "Brown Breads", category: { name: "Breads" } },
    { name: "Multigrain Breads", category: { name: "Breads" } },
       { name: "Healthy Snacks", category: { name: "Snacks" } }
  ];
    const FALLBACK_PRODUCTS = [
    { _id: "fp1", name: "Grapes – Green Seedless", subcategory: { name: "Fresh Fruits" } },
    { _id: "fp2", name: "Pomegranate", subcategory: { name: "Fresh Fruits" } },
    { _id: "fp3", name: "Mosambi (Sweet Lime)", subcategory: { name: "Fresh Fruits" } },
    { _id: "fp4", name: "Banana – Yelakki", subcategory: { name: "Fresh Fruits" } },
    { _id: "fp5", name: "Apple – Shimla", subcategory: { name: "Fresh Fruits" } },
    { _id: "fp6", name: "Pistachios – Roasted & Salted (250g)", subcategory: { name: "Dry Fruits" } },
    { _id: "fp7", name: "Cashews – W320", subcategory: { name: "Dry Fruits" } },
    { _id: "fp8", name: "Almonds – Premium", subcategory: { name: "Dry Fruits" } },
     { _id: "fp9", name: "Papaya (Medium, 1PC)", subcategory: { name: "Seasonal Fruits" } },
      { _id: "fp10", name: "Strawberries Punnet 250g", subcategory: { name: "Seasonal Fruits" } },
       { _id: "fp11", name: "Kesar Mangoes 2PCS", subcategory: { name: "Seasonal Fruits" } },
        { _id: "fp12", name: "Alphonso Mangoes (3 pcs)", subcategory: { name: "Seasonal Fruits" } },
         { _id: "fp13", name: "Organic Oranges (Pack of 4)", subcategory: { name: "Organic Fruits" } },
         { _id: "fp14", name: "Organic Blueberries (Punnet 125g)", subcategory: { name: "Organic Fruits" } },
         { _id: "fp15", name: "Organic Kiwi (Pack of 4)", subcategory: { name: "Organic Fruits" } },
         { _id: "fp16", name: "Mint Leaves (Pudina) – 100g Bunch", subcategory: { name: "Leafy Vegetables" } },
         { _id: "fp17", name: "Coriander Leaves (Cilantro) – 100g Bunch", subcategory: { name: "Leafy Vegetables" } },
         { _id: "fp18", name: "Fenugreek Leaves (Methi) – 250g Pack", subcategory: { name: "Leafy Vegetables" } },
         { _id: "fp19", name: "Spinach (Palak) – 250g Pack", subcategory: { name: "Leafy Vegetables" } },
         { _id: "fp20", name: "Beetroot – 500g Pack", subcategory: { name: "Root Vegetables" } },
         { _id: "fp21", name: "Carrot – 500g Pack", subcategory: { name: "Root Vegetables" } },
         { _id: "fp22", name: "Onion – 1kg Pack", subcategory: { name: "Root Vegetables" } },
         { _id: "fp23", name: "Potato – 1kg Pack", subcategory: { name: "Root Vegetables" } },
         { _id: "fp24", name: "Frozen Sweet Corn – 500g Pack", subcategory: { name: "Frozen Vegetables" } },
         { _id: "fp25", name: "Frozen Green Peas – 500g Pack", subcategory: { name: "Frozen Vegetables" } },
          { _id: "fp26", name: "Rolled Oats – 1kg Pack", subcategory: { name: "Whole Grains" } },
           { _id: "fp27", name: "Brown Rice – 1kg Pack", subcategory: { name: "Whole Grains" } },
            { _id: "fp28", name: "Whole Wheat Atta – 5kg Pack", subcategory: { name: "Whole Grains" } },
             { _id: "fp29", name: "Mixed Grains (Moong, Chana, Masoor) – 1kg Pack", subcategory: { name: "Mixed Grains" } },
              { _id: "fp30", name: "Multigrain Atta – 5kg Pack", subcategory: { name: "Mixed Grains" } },
              { _id: "fp31", name: "Sting Energy Drink – 250ml Can", subcategory: { name: "Energy Drinks" } },
              { _id: "fp32", name: "Gatorade Orange – 500ml Bottle", subcategory: { name: "Energy Drinks" } },
              { _id: "fp33", name: "Monster Energy Drink – 500ml Can", subcategory: { name: "Energy Drinks" } },
              { _id: "fp34", name: "Red Bull Energy Drink – 250ml Can", subcategory: { name: "Energy Drinks" } },
              { _id: "fp35", name: "Pepsi – 500ml Bottle", subcategory: { name: "Soft Drinks" } },
              { _id: "fp36", name: "Coca-Cola – 500ml Bottle", subcategory: { name: "Soft Drinks" } },
              { _id: "fp37", name: "Multigrain Brown Bread – 400g Loaf", subcategory: { name: "Brown Breads" } },
              { _id: "fp38", name: "Whole Wheat Brown Bread – 400g Loaf", subcategory: { name: "Brown Breads" } },
              { _id: "fp39", name: "Multigrain Seeded Bread – 500g Loaf", subcategory: { name: "Multigrain Breads" } },
              { _id: "fp40", name: "Multigrain Sandwich Bread – 400g Loaf", subcategory: { name: "Multigrain Breads" } },
              { _id: "fp41", name: "Haldiram’s Bhujia Sev – 200g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp42", name: "Uncle Chipps Real Potato Chips – 150g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp43", name: "Bikano Namkeen – Moong Dal – 200g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp44", name: "Kurkure Masala Munch – 150g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp45", name: "Balaji Wafers – Masala – 200g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp46", name: "Lay’s Classic Potato Chips – 150g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp47", name: "Bingo! Mad Angles – 150g Pack", subcategory: { name: "Healthy Snacks" } },
              { _id: "fp48", name: "Haldiram’s Aloo Bhujia – 200g Pack", subcategory: { name: "Healthy Snacks" } },
  ];

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const productList =
  !loading && products.length > 0 ? products : FALLBACK_PRODUCTS;

  const navigate = useNavigate();
  const API = process.env.REACT_APP_APIURL;

  // Load user
  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (userCookie) {
      try {
        setUser(JSON.parse(userCookie));
      } catch {
        toast.error("Invalid login session, please sign in again.", {
          style: { fontSize: "15px" },
        });
        Cookies.remove("user");
      }
    }
  }, []);

  // Fetch categories, subcategories, products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, subRes, prodRes] = await Promise.all([
          axios.get(`${API}/api/categories`),
          axios.get(`${API}/api/subcategories`),
          axios.get(`${API}/api/products`),
        ]);
        setCategories(catRes.data);
        setSubcategories(subRes.data);
        setProducts(prodRes.data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [API]);

const handleLogout = () => {
  if (pdata?.name) {
    toast.success(`Goodbye, ${pdata.name}!`, { style: { fontSize: "15px" } });
  }

  clearCart();
  setpdata(null); // update CartContext
  setUser(null);  // ✅ also clear the user state
  Cookies.remove("user");
  Cookies.remove("token");
  navigate("/");
};

  const categoryList =
    !loading && categories.length > 0 ? categories : FALLBACK_CATEGORIES;

  const subcategoryList =
    !loading && subcategories.length > 0
      ? subcategories
      : FALLBACK_SUBCATEGORIES;

  // Subcategories by category
  const subcategoriesByCategory = subcategoryList.reduce((acc, sub) => {
    const cat = sub.category?.name;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(sub);
    return acc;
  }, {});

  // Products by subcategory
const productsBySubcategory = productList.reduce((acc, prod) => {
  const sub = prod.subcategory?.name;
  if (!sub) return acc;

  if (!acc[sub]) acc[sub] = [];
  acc[sub].push(prod);
  return acc;
}, {});

  const handleSearchChange = async (e) => {
  const query = e.target.value;
  setSearchQuery(query);

  if (!query) {
    setSearchResults([]);
    return;
  }

  setSearchLoading(true);
  try {
    const res = await axios.get(`${API}/api/products/search?q=${query}`);
    setSearchResults(res.data);
  } catch (err) {
    console.error(err);
    setSearchResults([]);
  } finally {
    setSearchLoading(false);
  }
};

  return (
    <header>
      {/* MOBILE TOP BAR */}
      <div className="top-bar responsive">
        <div className="top-right center">
          Currency: USD <FaChevronDown /> | Language: English <FaChevronDown />
        </div>
      </div>

      {/* MOBILE HEADER */}
      <div className="main-header responsive">
   <div className="header-left">
  <Link to="/">
    <img src="/images/logo.jpg" alt="Logo" className="logo" />
  </Link>
</div>

        <div className="header-right">
          {searchOpen ? (
            <FaTimes className="icon" onClick={() => setSearchOpen(false)} />
          ) : (
            <RiSearchLine className="icon" onClick={() => setSearchOpen(true)} />
          )}

         <FiUser
  className="icon"
  onClick={() => setAccountOpen(!accountOpen)}
  style={{ cursor: "pointer" }}
/>

          <Link to="/cart">
            <div className="cart-icon">
              <FiShoppingBag className="icon" />
              <span className="item-count">{totalItems}</span>
            </div>
          </Link>

          <FiMenu className="hamburger" onClick={() => setSidebarOpen(true)} />
        </div>
        {searchOpen && (
  <div className="mobile-search-box">
    <input
      type="text"
      placeholder="Search products..."
      value={searchQuery}
      onChange={handleSearchChange}
      className="search-input"
    />
    {searchQuery && (
      <div className="search-suggestions">
        {searchLoading ? (
          <p>Loading...</p>
        ) : searchResults.length > 0 ? (
          searchResults.map((prod) => (
            <div
              key={prod._id}
              className="suggestion-item"
              onClick={() => {
                navigate(`/product/${prod._id}`);
                setSearchOpen(false);
                setSearchQuery("");
              }}
            >
              <img
                src={prod.image || "/images/logo.jpg"}
                alt={prod.name}
                className="suggestion-img"
              />
              <span>{prod.name}</span>
            </div>
          ))
        ) : (
          <p>No results found</p>
        )}
      </div>
    )}
  </div>
)}

      </div>
{accountOpen && isMobile && (
  <div className="account-box mobile-account-box">
    {user ? (
      <>
        <p>Hello, {user.name}</p>
        <p
          onClick={() => {
            handleLogout();
            setAccountOpen(false);
          }}
          style={{ cursor: "pointer" }}
        >
          Logout
        </p>
      </>
    ) : (
      <>
        <Link to="/login" onClick={() => setAccountOpen(false)}>
          <p>Sign In</p>
        </Link>
        <Link to="/register" onClick={() => setAccountOpen(false)}>
          <p>Register</p>
        </Link>
      </>
    )}
  </div>
)}


{/* DESKTOP ACCOUNT BOX */}




      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <span>MENU</span>
          <FaTimes className="close-icon" onClick={() => setSidebarOpen(false)} />
        </div>

      <ul className="sidebar-nav">
  {/* HOME */}
  <li
    onClick={() => {
      navigate("/");
      setSidebarOpen(false);
    }}
  >
    Home
  </li>

  {/* CATEGORIES */}
  {categoryList.map((cat, i) => (
    <li
      key={cat._id || i}
      onClick={() => {
        navigate(`/products/${cat.name.toLowerCase()}`);
        setSidebarOpen(false);
      }}
    >
      {cat.name}
    </li>
  ))}

  {/* BLOG */}
  <li
    onClick={() => {
      navigate("/blogs");
      setSidebarOpen(false);
    }}
  >
    Blog
  </li>

  {/* USER-ONLY NAV LINKS */}
  {user && (
    <>
      <li
        onClick={() => {
          navigate("/order-history");
          setSidebarOpen(false);
        }}
      >
        My Orders
      </li>

      <li
        onClick={() => {
          navigate("/change-password");
          setSidebarOpen(false);
        }}
      >
        Change Password
      </li>
    </>
  )}
</ul>

      </div>

      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* DESKTOP TOP BAR */}
      <div className="top-bar">
        <div className="top-left">Welcome to our online store!</div>
        <div className="top-right">
          <CurrencyLanguageBox />
        </div>
      </div>

      {/* DESKTOP HEADER */}
     <div className="main-header desktop-sticky-header">
        <div className="header-top">
          {/* Customer Support */}
          <div className="header-left">
            <div className="phone-circle">
              <FaPhoneAlt />
            </div>
            <div className="support-text">
              <span className="support-title">Customer Support</span>
              <span className="support-number">+91 9876543210</span>
            </div>
          </div>

          {/* Logo */}
    <div className="header-center">
  <Link to="/">
    <img src="/images/logo.jpg" alt="Logo" className="logo" />
  </Link>
</div>


          {/* Icons */}
          <div className="header-right">
            <div className="search-toggle">
              {searchOpen ? (
                <FaTimes
                  className="search-cross-icon"
                  onClick={() => setSearchOpen(false)}
                />
              ) : (
                <RiSearchLine className="icon" onClick={() => setSearchOpen(true)} />
              )}
            </div>

            <FiUser
              className="icon"
              onClick={() => setAccountOpen(!accountOpen)}
              style={{ cursor: "pointer" }}
            />

            <Link to="/cart">
              <div className="cart-icon">
                <FiShoppingBag className="icon" />
                <span className="item-count">{totalItems}</span>
              </div>
            </Link>

            {/* Search Box */}
            {searchOpen && (
              <div className="search-box">
<input
  type="text"
  placeholder="Search..."
  className="search-input"
  value={searchQuery}
  onChange={handleSearchChange}
/>
{searchQuery && (
  <div className="search-suggestions">
    {searchLoading ? (
      <p style={{ padding: "8px" }}>Loading...</p>
    ) : searchResults.length > 0 ? (
      searchResults.map((prod) => (
        <div
          key={prod._id}
          className="suggestion-item"
          onClick={() => navigate(`/product/${prod._id}`)}
        >
          <img
            src={prod.image || "/images/logo.jpg"}
            alt={prod.name}
            className="suggestion-img"
          />
          <span>{prod.name}</span>
        </div>
      ))
    ) : (
      <p className="no-results">No results found</p>
    )}
  </div>
)}

                <RiSearchLine className="search-btn" />
              </div>
            )}

            {/* Account Box */}
            {accountOpen && (
              <div className="account-box">
                {user ? (
                  <>
                    <p>Hello, {user.name}</p>
                    <p onClick={handleLogout} style={{ cursor: "pointer" }}>
                      Logout
                    </p>
                  </>
                ) : (
                  <>
                    <Link to="/login">
                      <p>Sign In</p>
                    </Link>
                    <Link to="/register">
                      <p>Register</p>
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="dotted-border"></div>

        {/* NAVIGATION BAR */}
        <nav className="nav-bar">
  <ul>
    <Link to="/">
      <li
        style={{
          color: location.pathname === "/" ? "#7AB831" : "#222",
          fontWeight: location.pathname === "/" ? 600 : 400,
        }}
      >
        Home
      </li>
    </Link>

 {categoryList.map((cat, index) => {
  const catPath = `/products/${cat.name.toLowerCase()}`;
  const isActive = location.pathname.startsWith(catPath); // ✅ checks if we're in that category

  return (
    <li
      key={cat._id || index}
      onMouseEnter={() => setHoveredMenu(cat.name)}
      onMouseLeave={() => setHoveredMenu(null)}
      onClick={() => {
        if (window.location.pathname === catPath) {
          window.dispatchEvent(new Event("resetFilters"));
        } else {
          navigate(catPath);
        }
      }}
      style={{
        color: isActive ? "#7AB831" : "#222",  // highlight only the category
        fontWeight: isActive ? 600 : 400,
      }}
    >
      {cat.name}

      {hoveredMenu === cat.name && (
        <div className="dropdown-box">
          {subcategoriesByCategory[cat.name]?.map((sub) => (
            <div className="dropdown-section" key={sub._id}>
              <h4>{sub.name}</h4>
              {productsBySubcategory[sub.name]?.map((prod) => (
                <p
                  key={prod._id}
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/product/${slugify(prod.name)}-${prod._id}`);
                    setSidebarOpen(false);
                    setHoveredMenu(null);
                    setSearchOpen(false);
                  }}
                >
                  {prod.name}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </li>
  );
})}


    <Link to="/blogs">
      <li
        style={{
          color: location.pathname === "/blogs" ? "#7AB831" : "#222",
          fontWeight: location.pathname === "/blogs" ? 600 : 400,
        }}
      >
        Blog
      </li>
    </Link>

    {user && (
      <>
        <Link to="/order-history">
          <li
            style={{
              color:
                location.pathname === "/order-history" ? "#7AB831" : "#222",
              fontWeight: location.pathname === "/order-history" ? 600 : 400,
            }}
          >
            My Orders
          </li>
        </Link>
        <Link to="/change-password">
          <li
            style={{
              color:
                location.pathname === "/change-password" ? "#7AB831" : "#222",
              fontWeight: location.pathname === "/change-password" ? 600 : 400,
            }}
          >
            Change Password
          </li>
        </Link>
      </>
    )}
  </ul>
</nav>

      </div>
    </header>
  );
};

export default Header;
