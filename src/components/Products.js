import React, { useEffect, useState } from "react";
import "./Products.css";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

const API = process.env.REACT_APP_APIURL;

const Products = () => {
  const { categoryName } = useParams();
  const [selectedAvailability, setSelectedAvailability] = useState(""); 
  useEffect(() => {
  window.scrollTo(0, 0);
}, [categoryName]);
useEffect(() => {
  setSelectedCategoryFilter("");     // reset category filter
  setSelectedSubcategoryFilter("");  // reset subcategory filter
  setSelectedRating(null);           // ✅ reset rating filter
  setPriceRange([10, 5000]);         // ✅ optional: reset price range
  setSelectedBadge(""); 
}, [categoryName]);

  const [expanded, setExpanded] = useState({});
  const [selectedSort, setSelectedSort] = useState("Relevance");

  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("");
  const [selectedSubcategoryFilter, setSelectedSubcategoryFilter] = useState("");
  const [priceRange, setPriceRange] = useState([10, 5000]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [badges, setBadges] = useState([]);          
const [selectedBadge, setSelectedBadge] = useState("");  

  const toggleExpand = (key) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const formattedName = categoryName
    ? categoryName.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Products";

  // ✅ Reset sidebar filter when header category changes
useEffect(() => {
  setSelectedSubcategoryFilter("");
}, [selectedCategoryFilter, categoryName, ]);


  // ✅ Fetch subcategories and products
useEffect(() => {
  const fetchData = async () => {
    try {
      if (subcategories.length === 0 && products.length === 0) setLoading(true);

      const [subRes, prodRes] = await Promise.all([
        fetch(`${API}/api/subcategories`),
        fetch(`${API}/api/products`),
      ]);

      const [subData, prodData] = await Promise.all([
        subRes.json(),
        prodRes.json(),
      ]);

      const activeCategory = selectedCategoryFilter || formattedName;

      const filteredSubs = subData.filter(
        (s) =>
          s.category?.name?.toLowerCase() === activeCategory.toLowerCase()
      );

      const filteredProds = prodData.filter(
        (p) =>
          p.subcategory?.category?.name?.toLowerCase() ===
          activeCategory.toLowerCase()
      );

      setSubcategories(filteredSubs);
      setProducts(filteredProds);
      const uniqueBadges = [
        ...new Set(filteredProds.map((p) => p.badge).filter(Boolean)),
      ];
      setBadges(uniqueBadges);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [categoryName, selectedCategoryFilter]); // ✅ both triggers


  return (
    <>
  <Helmet>
    <title>
      {formattedName
        ? `${formattedName} Online | Buy ${formattedName} at Best Price`
        : "Products | Online Shopping"}
    </title>

    <meta
      name="description"
      content={
        formattedName
          ? `Buy ${formattedName} online at best prices. Explore top quality products, latest offers, fast delivery, and secure shopping.`
          : "Shop products online at best prices with fast delivery and secure checkout."
      }
    />

    <meta
      name="keywords"
      content={`${formattedName}, buy ${formattedName} online, best price ${formattedName}, online shopping`}
    />
  </Helmet>
    <div className="products-page">
      {/* Header Box */}
      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">{formattedName}</h2>
        </div>
        <div className="products-header-right">
        <div className="breadcrumb">
  <Link to="/" className="breadcrumb-home">Home</Link>
  <span className="breadcrumb-separator">/</span>
  <span className="breadcrumb-current">{formattedName}</span>
</div>

        </div>
      </div>

      {/* Content */}
      <div className="products-content">
<LeftSection
  expanded={expanded}
  toggleExpand={toggleExpand}
  categoryName={formattedName}
  subcategories={subcategories}
  selectedCategoryFilter={selectedCategoryFilter}
  setSelectedCategoryFilter={setSelectedCategoryFilter}
  selectedSubcategoryFilter={selectedSubcategoryFilter}
  setSelectedSubcategoryFilter={setSelectedSubcategoryFilter}
  priceRange={priceRange}
  setPriceRange={setPriceRange}
  selectedRating={selectedRating}
  setSelectedRating={setSelectedRating}
  badges={badges}                           // ✅ new
  selectedBadge={selectedBadge}             // ✅ new
  setSelectedBadge={setSelectedBadge}       // ✅ new
   selectedAvailability={selectedAvailability}
  setSelectedAvailability={setSelectedAvailability}
/>


<RightSection
  selectedSort={selectedSort}
  setSelectedSort={setSelectedSort}
  displayedProducts={products}
  selectedCategoryFilter={selectedCategoryFilter}
  selectedSubcategoryFilter={selectedSubcategoryFilter}
  priceRange={priceRange}
  selectedRating={selectedRating}
  selectedBadge={selectedBadge}             // ✅ new
   selectedAvailability={selectedAvailability}
/>

      </div>

      {/* Loader */}

    </div>
    </>
  );
};

export default Products;
