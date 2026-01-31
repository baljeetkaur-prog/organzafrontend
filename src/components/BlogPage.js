import React, { useState } from "react";
import { FaSearch, FaShareAlt } from "react-icons/fa";
import { Helmet } from "react-helmet";
import { Link, useLocation } from "react-router-dom";
import "./BlogPage.css";
import { useEffect } from "react";

// Import blogs, categories, and tags
import { blogs, categories, tags } from "./blogData";

const BlogsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 10;
  const handleShare = (e, blog) => {
  e.preventDefault();   // 🚫 stop <Link> navigation
  e.stopPropagation();  // 🚫 stop bubbling

  const blogUrl = `${window.location.origin}/blog/${blog.slug}`;

  if (navigator.share) {
    navigator.share({
      title: blog.title,
      text: blog.title,
      url: blogUrl,
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(blogUrl);
    alert("Blog link copied to clipboard!");
  }
};

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
const urlSearch = queryParams.get("search") || "";
const [search, setSearch] = useState(urlSearch);
useEffect(() => {
  setSearch(urlSearch);
  setCurrentPage(1);
}, [urlSearch]);


  // 1️⃣ Filter blogs based on category AND search
  const filteredBlogs = blogs
    .filter((blog) =>
      activeCategory === "All" ? true : blog.category === activeCategory
    )
    .filter((blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase())
    );

  // 2️⃣ Pagination calculations
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  // 3️⃣ Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>Our Blog</title>
        <meta
          name="description"
          content="Read the latest articles, updates, and stories from our blog."
        />
      </Helmet>

      <div className="products-page">
        {/* Header */}
        <div className="products-header-box">
          <div className="products-header-left">
            <h2 className="product-name-head">Our Blog</h2>
          </div>
          <div className="products-header-right">
            <div className="breadcrumb">
           <Link to="/" className="breadcrumb-home">Home</Link>
&nbsp;/&nbsp;
<span>Blog</span>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="blogs-layout">
          {/* MAIN CONTENT */}
          <div className="blogs-main-content">
            <div className="blogs-page-wrapper">
              {currentBlogs.length > 0 ? (
                currentBlogs.map((blog, index) => (
                  <div className="blog-card" key={index}>
                    <Link to={`/blog/${blog.slug}`} className="blog-link">
                      <div className="blog-image-wrapper">
                        <img src={blog.image} alt={blog.title} />
                        <div className="overlay-icons">
                         
                       <div
  className="icon"
  onClick={(e) => handleShare(e, blog)}
>
  <FaShareAlt />
</div>

                        </div>
                        <div className="blog-overlay-box">
                          <div className="blog-date">{blog.date}</div>
                          <div className="blog-title">{blog.title}</div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))
              ) : (
                <div className="no-blogs-message">
                  No blogs match your search.
                </div>
              )}
            </div>

            {/* PAGINATION – left-aligned below blogs */}
            {totalPages > 1 && (
              <div className="blog-pagination-box blog-pagination-left">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    className={currentPage === i + 1 ? "active-page" : ""}
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="blog-sidebar">
            {/* Search */}
            <div className="sidebar-box">
              <h4>Search</h4>
              <div className="sidebar-search">
                <input
                  type="text"
                  placeholder="Search blogs..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1); // reset page to 1 when searching
                  }}
                />
              </div>
            </div>

            {/* Recent Blogs */}
            <div className="sidebar-box">
              <h4>Recent Posts</h4>
              <ul className="recent-posts">
                {blogs
                  .slice(-3) // latest 3 blogs
                  .reverse() // newest first
                  .map((b, i) => (
                    <li key={i} className="recent-post-item">
                      <Link to={`/blog/${b.slug}`} className="blog-link">
                        <img src={b.image} alt={b.title} />
                        <span>{b.title}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="sidebar-box">
              <h4>Categories</h4>
              <ul className="blog-categories">
                <li
                  key="all"
                  onClick={() => {
                    setActiveCategory("All");
                    setCurrentPage(1);
                  }}
                  style={{
                    color: activeCategory === "All" ? "#7ab831" : "#000",
                    cursor: "pointer",
                  }}
                >
                  All
                </li>
                {categories.map((cat, i) => (
                  <li
                    key={i}
                    onClick={() => {
                      setActiveCategory(cat);
                      setCurrentPage(1);
                    }}
                    style={{
                      color: activeCategory === cat ? "#7ab831" : "#000",
                      cursor: "pointer",
                    }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="sidebar-box">
              <h4>Tags</h4>
              <div className="blog-tags">
                {tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default BlogsPage;
