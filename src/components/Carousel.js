import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./Carousel.css"; 
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    smallText: "Get Flat 20% Off",
    heading: "Fresh Organic Fruits",
    buttonText: "SHOP NOW",
    image: "/images/banner-1.jpg",
    link: "/products/fruits",
  },
  {
    smallText: "Get Flat 20% Off",
    heading: "Fresh Organic Vegetables",
    buttonText: "SHOP NOW",
    image: "/images/banner-2.jpg",
    link: "/products/vegetables",
  }
];

const Carousel = () => {
  const sliderRef = useRef();
  const [activeSlide, setActiveSlide] = useState(0); 
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const settings = {
    dots: false, // disable default dots
    arrows: !isMobile,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    cssEase: "linear",
    nextArrow: <CustomArrow direction="right" />,
    prevArrow: <CustomArrow direction="left" />,
    afterChange: (current) => setActiveSlide(current),
  };

  return (
    <div className="carousel-container">
      <Slider {...settings} ref={sliderRef}>
        {slides.map((slide, index) => (
          <div key={index} className="carousel-slide">
            <img src={slide.image} alt={slide.heading} className="carousel-image" />
            <div className={`carousel-text ${activeSlide === index ? "animate" : ""}`}>
              <p className="small-text">{slide.smallText}</p>
              <h2 className="heading">{slide.heading}</h2>
             <button
  className="shop-btn"
  onClick={() => navigate(slide.link)}
>
  {slide.buttonText}
</button>
            </div>
            <div className="bottom-shape"></div>
          </div>
        ))}
      </Slider>

      {/* Custom mobile dots */}
      {isMobile && (
        <div className="mobile-dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`dot ${activeSlide === index ? "active" : ""}`}
              onClick={() => sliderRef.current.slickGoTo(index)}
            ></span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;

const CustomArrow = ({ onClick, direction }) => {
  return (
    <div className={`custom-arrow ${direction}`} onClick={onClick}>
      <span>{direction === "left" ? "<" : ">"}</span>
    </div>
  );
};
