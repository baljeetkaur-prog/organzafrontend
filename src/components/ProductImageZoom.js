import React, { useState } from "react";

const ProductImageZoom = ({ src, alt }) => {
  const [transformOrigin, setTransformOrigin] = useState("center center");
  const [isZoomed, setIsZoomed] = useState(false);

  const handleMouseMove = (e) => {
    if (!isZoomed) return; // ✅ only track cursor when zoomed
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setTransformOrigin(`${x}% ${y}%`);
  };

  return (
    <div
      className="zoom-main-image-box"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsZoomed(true)}
      onMouseLeave={() => {
        setIsZoomed(false);
        setTransformOrigin("center center"); // ✅ recenter when zoom ends
      }}
      style={{
        overflow: "hidden", // ✅ prevents image from leaking out
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src={src}
        alt={alt}
        className="main-product-image"
        style={{
          transform: isZoomed ? "scale(2.8)" : "scale(1.25)",
          transformOrigin,
          cursor: isZoomed ? "zoom-out" : "zoom-in",
          transition: "transform 0.35s ease-out, transform-origin 0.15s ease-out",
        }}
      />
    </div>
  );
};

export default ProductImageZoom;
