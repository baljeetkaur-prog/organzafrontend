import React from "react";
import "./OfferSection.css";
import { useNavigate } from "react-router-dom";

const offers = [
  {
    image: "/images/offer1.jpg",
    discount: "20% Off",
    product: "Strawberry",
    link: "/products/fruits",
  },
  {
    image: "/images/offer-2.jpg",
    discount: "50% Off",
    product: "Orange Juice",
    link: "/products/beverages",
  },
  {
    image: "/images/offer-3.jpg",
    discount: "40% Off",
    product: "Kiwi Fruits",
    link: "/products/fruits",
  },
];


const OfferSection = () => {
  const navigate = useNavigate();
  return (
    <section className="offer-section">
      <div className="content-wrapper">
        <div className="offer-cards">
          {offers.map((offer, index) => (
            <div key={index} className="offer-card">
              <div className="offer-image">
                <img src={offer.image} alt={offer.product} />
              </div>
            <div className="offer-text-wrapper">
  <div className="offer-text">
    <h3 className="discount">{offer.discount}</h3>
    <h2 className="product">{offer.product}</h2>
   <button
  className="shop-now"
  onClick={() => navigate(offer.link)}
>
  SHOP NOW
</button>

  </div>
</div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
