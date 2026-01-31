import React, { useState, useEffect, useRef } from "react";
import { FaSearch, FaShareAlt } from "react-icons/fa";
import "./Blogsection.css";
import { useNavigate } from "react-router-dom";



// ✅ import blogs from blogData
import { blogs as allBlogs } from "./blogData"; // adjust path if needed

const Blogsection = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [activeSide, setActiveSide] = useState("");
  const [cardWidth, setCardWidth] = useState(415);
  const [visibleCards, setVisibleCards] = useState(3);
  const wrapperRef = useRef(null);
  const handleShare = (e, blog) => {
  e.stopPropagation(); // 🚫 prevent card click navigation

  const blogUrl = `${window.location.origin}/blog/${blog.slug}`;

  if (navigator.share) {
    navigator.share({
      title: blog.title,
      text: blog.title,
      url: blogUrl,
    }).catch((err) => console.log("Share cancelled", err));
  } else {
    navigator.clipboard.writeText(blogUrl);
    alert("Blog link copied to clipboard!");
  }
};

  const navigate = useNavigate();
  const goToBlog = (slug) => {
  navigate(`/blog/${slug}`);
};

  // ✅ latest 3 blogs (newest first)
  const latestBlogs = [...allBlogs].slice(-3).reverse();

  // ✅ Responsive update for visible cards
  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      const wrapperWidth = wrapperRef.current?.clientWidth || width;

      if (width <= 768) {
        setVisibleCards(1);
        setCardWidth(wrapperWidth);
      } else if (width <= 1024) {
        setVisibleCards(2);
        setCardWidth(wrapperWidth / 2);
      } else {
        setVisibleCards(3);
        setCardWidth(415);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  // ✅ Slide functions
  const slideRight = () => {
    if (latestBlogs.length <= visibleCards) return;

    if (startIndex < latestBlogs.length - visibleCards) {
      setStartIndex(startIndex + 1);
      setActiveSide("right");
    } else {
      setStartIndex(0);
    }
  };

  const slideLeft = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
      setActiveSide("left");
    }
  };

  return (
    <section className="blog-section">
      <div className="blog-box">
        <h2 className="blog-heading">From Our Blog</h2>

        <div className="heading-line">
          <div className={`line left-line ${activeSide === "left" ? "active" : ""}`} />

          <div className="diamond-container">
            <div
              className={`diamond left-diamond ${activeSide === "left" ? "active" : ""}`}
              onClick={slideLeft}
              onMouseEnter={() => setActiveSide("left")}
              onMouseLeave={() => setActiveSide("")}
            >
              <span>&lt;</span>
            </div>

            <div
              className={`diamond right-diamond ${activeSide === "right" ? "active" : ""}`}
              onClick={slideRight}
              onMouseEnter={() => setActiveSide("right")}
              onMouseLeave={() => setActiveSide("")}
            >
              <span>&gt;</span>
            </div>
          </div>

          <div className={`line right-line ${activeSide === "right" ? "active" : ""}`} />
        </div>

        {/* Slider */}
        <div className="blog-slider-wrapper" ref={wrapperRef}>
          <div
            className="blog-slider"
            style={{
              transform: `translateX(-${startIndex * (cardWidth + 20)}px)`,
              transition: "transform 0.6s ease-in-out",
            }}
          >
            {latestBlogs.map((blog, index) => (
         <div
  className="blog-card"
  key={index}
  style={{ width: `${cardWidth}px` }}
  onClick={() => goToBlog(blog.slug)}
>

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
                <div
  className="blog-title"
  onClick={(e) => {
    e.stopPropagation();
    goToBlog(blog.slug);
  }}
>
  {blog.title}
</div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Blogsection;
