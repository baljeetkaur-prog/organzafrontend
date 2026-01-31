import React, { useState } from "react";
import "./Testimonial.css";

const testimonials = [
  {
    name: "Ananya Sharma",
    image: "/images/customer-1.png",
    text: "I’ve been ordering fruits and vegetables from Organza for the past few months, and the quality has been consistently amazing. Everything arrives fresh, well-packed, and on time. It honestly feels like buying directly from a local organic farm."
  },
  {
    name: "Rohit Mehta",
    image: "/images/customer-2.png",
    text: "Organza has completely changed the way I shop for groceries. The organic produce is top-notch, prices are fair, and delivery is super smooth. I especially love how clean and easy the website is to use."
  },
  {
    name: "Neha Verma",
    image: "/images/customer-3.png",
    text: "What I appreciate most about Organza is the trust factor. The fruits are fresh, vegetables last longer, and the overall shopping experience feels premium. Highly recommended for anyone looking for healthy, organic groceries."
  },
];


const Testimonial = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [activeSide, setActiveSide] = useState("");

  const cardWidth = 1200; // one card width

  const slideLeft = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
    setActiveSide("left");
  };

  const slideRight = () => {
    if (startIndex < testimonials.length - 1)
      setStartIndex(startIndex + 1);
    setActiveSide("right");
  };

  return (
    <section
      className="testimonial-section"
      style={{
        backgroundImage: `url('/images/bg-image-testimonial.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        padding: "25px 20px",
      }}
    >
  <div className="testimonial-heading-wrapper">
  <h2 className="testimonial-heading">Our Testimonial</h2>
  <div className="testimonial-heading-line">
    <div className={`testimonial-line left-line ${activeSide === "left" ? "active" : ""}`}></div>
    <div className="testimonial-diamond-container">
      <div
        className={`testimonial-diamond left-diamond ${activeSide === "left" ? "active" : ""}`}
        onClick={slideLeft}
        onMouseEnter={() => setActiveSide("left")}
        onMouseLeave={() => setActiveSide("")}
      >
        <span>&lt;</span>
      </div>
      <div
        className={`testimonial-diamond right-diamond ${activeSide === "right" ? "active" : ""}`}
        onClick={slideRight}
        onMouseEnter={() => setActiveSide("right")}
        onMouseLeave={() => setActiveSide("")}
      >
        <span>&gt;</span>
      </div>
    </div>
    <div className={`testimonial-line right-line ${activeSide === "right" ? "active" : ""}`}></div>
  </div>
</div>


      <div className="testimonial-slider-wrapper">
      <div
  className="testimonial-slider"
  style={{
    transform: `translateX(-${startIndex * 100}%)`,
    transition: "transform 0.5s ease-in-out",
    width: `${testimonials.length * 100}%`,
  }}
>

          {testimonials.map((t, idx) => (
<div className="testimonial-card">
  <div className="testimonial-text">{t.text}</div>

  <div className="testimonial-vertical-line"></div>

  <div className="testimonial-image-wrapper">
    <img src={t.image} alt={t.name} />
  </div>

  <div className="testimonial-name">{t.name}</div>
</div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
