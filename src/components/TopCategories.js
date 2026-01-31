import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./TopCategories.css";

const products = [
  { name: "Fruits", image: "/images/thumb-1.png" },
  { name: "Vegetables", image: "/images/thumb-2.png" },
  { name: "Multigrain", image: "/images/thumb-3.png" },
  { name: "Beverages", image: "/images/thumb-4.png" },
  { name: "Breads", image: "/images/thumb-5.png" },
  { name: "Snacks", image: "/images/thumb-6.png" },
];

const TopCategories = () => {
  const navigate = useNavigate(); // ✅ useNavigate for routing
  const [startIndex, setStartIndex] = useState(0);
  const [activeSide, setActiveSide] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [containerWidth, setContainerWidth] = useState(window.innerWidth);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setContainerWidth(wrapperRef.current?.offsetWidth || window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCards = isMobile ? 3 : 5;
  const cardGap = isMobile ? 10 : 20;
  const cardWidth = (containerWidth - cardGap * (visibleCards - 1)) / visibleCards;

  const slideLeft = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const slideRight = () => {
    if (startIndex < products.length - visibleCards) setStartIndex(startIndex + 1);
  };

  const maxTranslate = (products.length - visibleCards) * (cardWidth + cardGap);
  const translateX = Math.min(startIndex * (cardWidth + cardGap), maxTranslate);

  return (
    <section className="top-categories">
      <div className="content-wrapper">
        <h2 className="heading">Top Categories</h2>

        <div className="heading-line">
          <div className={`line left-line ${activeSide === "left" ? "active" : ""}`}></div>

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

          <div className={`line right-line ${activeSide === "right" ? "active" : ""}`}></div>
        </div>

        <div className="product-slider-wrapper" ref={wrapperRef}>
          <div
            className="product-slider"
            style={{
              transform: `translateX(-${translateX}px)`,
              transition: "transform 0.6s ease-in-out",
              gap: `${cardGap}px`,
            }}
          >
            {products.map((prod, index) => (
              <div
                key={index}
                className="product-card"
                style={{ width: `${cardWidth}px`, cursor: "pointer" }}
                onClick={() => navigate(`/products/${prod.name.toLowerCase()}`)} // ✅ navigate on click
              >
                <div className="product-name">{prod.name}</div>
                <div className="product-image">
                  <img src={prod.image} alt={prod.name} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
