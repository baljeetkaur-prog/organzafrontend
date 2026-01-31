// WishlistContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "./CartContext";
import { toast } from "react-toastify";

const WishListContext = createContext();
const API = process.env.REACT_APP_APIURL;

export const WishListProvider = ({ children }) => {
  const { pdata } = useCart();
  const [wishlist, setWishlist] = useState([]);

  // ✅ Fetch wishlist
  const fetchWishlist = async () => {
    const currentUserId = pdata?._id;
    if (!currentUserId) {
      setWishlist([]);
      return;
    }

    try {
      const res = await axios.get(`${API}/api/wishlist/${currentUserId}`);
      setWishlist(res.data.items || []);
    } catch (err) {
      console.error("Error loading wishlist:", err);
      setWishlist([]);
    }
  };

  // ✅ Sync wishlist on login / logout
  useEffect(() => {
    if (pdata?._id) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [pdata?._id]);

  // ✅ Add
  const addToWishlist = async (product) => {
    const currentUserId = pdata?._id;

    if (!currentUserId) {
      toast.info("Please login to add items to wishlist");
      return { success: false, reason: "not_logged_in" };
    }

    try {
      const res = await axios.post(`${API}/api/wishlist/add`, {
        userId: currentUserId,
        product,
      });

      if (res.data.success) {
        setWishlist(res.data.wishlist.items);
        return { success: true };
      } else {
        return { success: false, reason: "already_exists" };
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to add to wishlist"
      );
      return { success: false, reason: "error" };
    }
  };

  // ✅ Remove
  const removeFromWishlist = async (itemId) => {
    const currentUserId = pdata?._id;
    if (!currentUserId) {
      setWishlist([]);
      return;
    }

    try {
      const res = await axios.delete(
        `${API}/api/wishlist/item/${currentUserId}/${itemId}`
      );
      setWishlist(res.data.wishlist.items);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <WishListContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        fetchWishlist,
      }}
    >
      {children}
    </WishListContext.Provider>
  );
};

export const useWishlist = () => useContext(WishListContext);
