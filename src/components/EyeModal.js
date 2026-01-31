import React, { useState } from "react";
import {
  FaRegHeart,
  FaBalanceScale,
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./EyeModal.css";
import { useWishlist } from "./WishListContext";
import { useCompare } from "./CompareContext";
import { FaHeart } from "react-icons/fa";


const API = process.env.REACT_APP_APIURL;

const EyeModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(
    product.image?.startsWith("http")
      ? product.image
      : `${API}${product.image}`
  );

  const { pdata, addToCart } = useCart();
  const navigate = useNavigate();
  const { wishlist, addToWishlist } = useWishlist();
const { addToCompare } = useCompare();


  if (!product) return null;

  // ✅ Quantity handlers
  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => Math.max(1, q - 1));

  // ✅ Add to Cart (same logic as Productdetail)
  const handleAddToCart = async () => {
    if (!pdata || !pdata._id) {
      toast.info("Please login to add to cart");
      sessionStorage.setItem("returnURL", window.location.pathname);
      navigate("/login");
      return;
    }

    const productToAdd = {
      productId: product._id,
      name: product.name,
      image: mainImage,
      price: product.discountedPrice || product.originalPrice,
      quantity,
    };

    const success = await addToCart(productToAdd);
    success ? toast.success("Added to cart!") : toast.error("Failed to add product");
  };
  const handleWishlistClick = async () => {
  if (!pdata || !pdata._id) {
    toast.info("Please login to add to wishlist");
    sessionStorage.setItem("returnURL", window.location.pathname);
    navigate("/login");
    return;
  }

  const productToWishlist = {
    productId: product._id.toString(),
    name: product.name,
    image: mainImage,
    price: product.discountedPrice || product.originalPrice,
  };

  const result = await addToWishlist(productToWishlist);

  if (result.success) {
    toast.success("Added to wishlist!");
  } else if (result.reason === "already_exists") {
    toast.info("Already in your wishlist");
  }
};
const handleAddToCompare = () => {
  const productToCompare = {
    _id: product._id,
    name: product.name,
    image: mainImage,
    originalPrice: product.originalPrice,
    discountedPrice: product.discountedPrice,
    discountPercent: product.discountPercent || 0,
    specifications: product.specifications || {},
    category: product.category || "N/A",
  };

  addToCompare(productToCompare);
};
const isInWishlist = wishlist.some(
  (i) => String(i.productId) === String(product._id)
);
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

const productSlug = slugify(product.name);
const productUrl = `${window.location.origin}/product/${productSlug}-${product._id}`;

const encodedUrl = encodeURIComponent(productUrl);
const encodedName = encodeURIComponent(product.name);
const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
const whatsappShare = `https://wa.me/?text=${encodedName}%20${encodedUrl}`;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <div className="modal-top">
          {/* LEFT IMAGE */}
          <div className="modal-left">
            <div className="modal-main-image">
              <img src={mainImage} alt={product.name} />
            </div>
          </div>

          {/* RELATED IMAGES */}
          <div className="modal-related-images">
            {product.relatedImages?.map((img, i) => {
              const imgSrc = img.startsWith("http") ? img : `${API}${img}`;
              return (
                <div key={i} className="related-image-box">
                  <img
                    src={imgSrc}
                    alt="related"
                    onClick={() => setMainImage(imgSrc)}
                  />
                </div>
              );
            })}
          </div>

          {/* RIGHT CONTENT */}
          <div className="modal-right">
            <h2 className="modal-product-name">{product.name}</h2>

            {/* PRICE */}
            <div className="modal-prices">
              {product.originalPrice > product.discountedPrice && (
                <span className="original-price">
                  ₹{product.originalPrice.toFixed(2)}
                </span>
              )}

              <div className="discounted-container">
                <span className="discounted-price">
                  ₹{product.discountedPrice.toFixed(2)}
                </span>
                {product.discountPercent > 0 && (
                  <button className="save-offer">
                    Save {product.discountPercent}%
                  </button>
                )}
              </div>
            </div>

            <p className="tax-included">Tax Included</p>

            {/* DESCRIPTION */}
            <p className="modal-description">{product.description}</p>

            {/* ACTIONS */}
            <div className="modal-actions">
              <div className="quantity-wrapper">
                <span>Quantity:</span>
                <div className="quantity-box">
                  <button onClick={decreaseQty}>-</button>
                  <span>{quantity}</span>
                  <button onClick={increaseQty}>+</button>
                </div>
              </div>

              <button className="add-to-cart" onClick={handleAddToCart}>
                ADD TO CART
              </button>

        <div className="icon-buttons">
  <div className="icon-btn" onClick={handleWishlistClick}>
    {isInWishlist ? <FaHeart color="red" /> : <FaRegHeart />}
  </div>

  <div className="icon-btn" onClick={handleAddToCompare}>
    <FaBalanceScale />
  </div>
</div>

            </div>
          </div>
        </div>

        {/* SHARE */}
        <div className="modal-bottom">
          <hr />
       <div className="modal-share">
  <span>Share:</span>

  <a
    href={facebookShare}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on Facebook"
  >
    <FaFacebookF />
  </a>

  <a
    href={whatsappShare}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on WhatsApp"
  >
    <FaWhatsapp />
  </a>

  <FaInstagram
    title="Copy link for Instagram"
    style={{ cursor: "pointer" }}
    onClick={() => {
      navigator.clipboard.writeText(productUrl);
      toast.success("Product link copied! Paste it on Instagram.");
    }}
  />
</div>

        </div>
      </div>
    </div>
  );
};

export default EyeModal;
