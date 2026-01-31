import React, { useEffect } from "react";
import { FaTrashAlt, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet"; // ✅ import Helmet
import "./Cart.css";
import { useWishlist } from "./WishListContext";
import { useCart } from "./CartContext";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, fetchWishlist } = useWishlist();
  const { pdata, addToCart } = useCart();

  useEffect(() => {
    if (pdata?._id) {
      fetchWishlist();
    }
  }, [pdata?._id]);

  const handleMoveToCart = async (item) => {
    const success = await addToCart({
      productId: item.productId,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: 1,
    });

    if (success) {
      toast.success("Moved to cart!");
      removeFromWishlist(item._id);
    } else {
      toast.error("Failed to move to cart");
    }
  };

  return (
    <div className="products-page">
      {/* ✅ Helmet for SEO */}
      <Helmet>
        <title>My Wishlist - Organza Grocery Store</title>
        <meta
          name="description"
          content="View your wishlist at Fresh Grocery Store. Save your favorite fresh fruits, vegetables, and daily essentials to buy later or move to cart easily."
        />
      </Helmet>

      <div className="products-header-box">
        <div className="products-header-left">
          <h2 className="product-name-head">Wishlist</h2>
        </div>
        <div className="products-header-right">
               <div className="breadcrumb">
<Link to="/" className="breadcrumb-home">Home</Link>
<span className="breadcrumb-separator">/</span>
<span className="breadcrumb-current">Wishlist</span>
</div>
        </div>
      </div>

      <div className="cart-content">
        <div className="cart-left-section">
          <div className="cart-items-box">
            <div className="cart-header">YOUR WISHLIST</div>

            {wishlist.length === 0 ? (
              <div style={{ padding: "30px", textAlign: "center", color: "#555" }}>
                Your wishlist is empty.
              </div>
            ) : (
              wishlist.map((item) => (
                <div className="cart-item" key={item._id}>
                  <div className="cart-img">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-details">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-final-price">₹{item.price}</div>
                  </div>

                  <div className="cart-actions" style={{ gap: "20px" }}>
                    <button
                      className="checkout-btn"
                      onClick={() => handleMoveToCart(item)}
                    >
                      <FaShoppingCart /> Move to Cart
                    </button>

                    <FaTrashAlt
                      className="delete-icon"
                      onClick={() => removeFromWishlist(item._id)}
                    />
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="continue-shopping">
            <Link to="/products">&lt; Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
