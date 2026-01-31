import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams, useNavigate } from "react-router-dom";
import "./BlogPage.css";
import { FaRegCalendarAlt, FaUser } from "react-icons/fa";
import { blogs, categories, tags } from "./blogData";

const BlogsDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const currentBlog = blogs.find((b) => b.slug === slug);

  if (!currentBlog) {
    return (
      <div className="products-page">
        <h2 style={{ padding: "50px" }}>Blog not found</h2>
      </div>
    );
  }

  // Handle search input: redirect to blogs page with query
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    // navigate to /blogs page with search param
    navigate(`/blogs?search=${encodeURIComponent(value)}`);
  };
  const handleKeyPress = (e) => {
  if (e.key === "Enter") {
    navigate(`/blogs?search=${encodeURIComponent(search)}`);
  }
};

  return (
    <>
      <Helmet>
        <title>{currentBlog.title}</title>
        <meta name="description" content={currentBlog.title} />
      </Helmet>

      <div className="products-page">
        {/* HEADER */}
        <div className="products-header-box">
          <div className="products-header-left">
            <h2 className="product-name-head">Blog Details</h2>
          </div>
          <div className="products-header-right">
           <div className="breadcrumb">
  <Link to="/" className="breadcrumb-link">Home</Link>
  &nbsp;/&nbsp;
  <Link to="/blogs" className="breadcrumb-link">Blog</Link>
  &nbsp;/&nbsp;
  <span className="breadcrumb-current">{currentBlog.title}</span>
</div>

          </div>
        </div>

        {/* CONTENT */}
        <div className="blogs-layout">
          {/* BLOG DETAIL */}
          <div className="blog-detail">
            <img
              src={currentBlog.image}
              alt={currentBlog.title}
              className="blog-detail-image"
            />

            <h1 className="blog-detail-title">{currentBlog.title}</h1>

            <div className="blog-detail-meta">
              <span className="meta-item">
                <FaRegCalendarAlt className="meta-icon" />
                {currentBlog.date}
              </span>
              <span className="meta-item">
                <FaUser className="meta-icon" />
                {currentBlog.author}
              </span>
            </div>

            <div className="blog-detail-content">
              {currentBlog.content.split("\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* TAGS */}
            <div className="blog-detail-tags">
              {currentBlog.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>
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
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={handleKeyPress} // trigger only on Enter
/>

              </div>
            </div>

            {/* Recent Posts */}
            <div className="sidebar-box">
              <h4>Recent Posts</h4>
              <ul className="recent-posts">
                {blogs
                  .slice(-3)
                  .reverse()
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

export default BlogsDetailPage;
