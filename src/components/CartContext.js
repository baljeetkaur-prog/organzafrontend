  // src/components/contexts/CartContext.jsx
  import React, { createContext, useContext, useState, useEffect } from "react";
  import axios from "axios";
  import { toast } from "react-toastify";
  import Cookies from "js-cookie";   //  <-- ADDED

  // Create Cart Context
  const CartContext = createContext();


  export const CartProvider = ({ children }) => {

    // ---------------------------------------------
    // ✅ Load user from sessionStorage + cookie fallback
    // ---------------------------------------------
    const [pdata, setpdata] = useState(null);
  useEffect(() => {
    const userCookie = Cookies.get("user");
    const tokenCookie = Cookies.get("token");

    if (userCookie) {
      setpdata(JSON.parse(userCookie));
    }
    if (tokenCookie) {
      setToken(tokenCookie);
    }
  }, []);


    const [cartdata, setcartdata] = useState([]);
    const [carttotal, setcarttotal] = useState(0);
    const [itemcount, setitemcount] = useState(0);
    const [token, setToken] = useState(null);

    const API = process.env.REACT_APP_APIURL;

    // ---------------------------------------------
    // ✅ Sync pdata → sessionStorage + cookies
    // ---------------------------------------------
  useEffect(() => {
    if (pdata) {
      sessionStorage.setItem("uinfo", JSON.stringify(pdata));
      Cookies.set("user", JSON.stringify(pdata), { expires: 7 });
    } else {
      sessionStorage.removeItem("uinfo");
      Cookies.remove("user");
      Cookies.remove("token");
      setcartdata([]);
    }
  }, [pdata]);



    // Fetch cart for logged-in user
    useEffect(() => {
      if (pdata?._id) {
        fetchCart(pdata._id); 
      }
    }, [pdata]);

  const fetchCart = async (userId = pdata?._id) => {
    if (!userId) {
      setcartdata([]);
      return;
    }
    try {
  const response = await axios.get(
    `${API}/api/cart/${userId}`,
    { withCredentials: true }
  );
      const items = response.data.items || [];

      // Always map with proper key and ensure quantity is number
      const formattedItems = items.map(item => ({
        ...item,
        key: item._id?.toString(),        // ← critical
        quantity: Number(item.quantity) || 1
      }));

      setcartdata(formattedItems);
    } catch (err) {
      console.error("Fetch cart error:", err);
      toast.error("Failed to load cart");
      setcartdata([]);
    }
  };

    // Add item
  const addToCart = async (product) => {
    if (!pdata || !pdata._id) {
      toast.info("Please login to add to cart");
      return false;
    }

    try {
      const response = await axios.post(
        `${API}/api/cart/add`,
        { userId: pdata._id, product },
        { withCredentials: true }   // ← REQUIRED
      );

      if (response.data.success) {
        setcartdata(
          response.data.cart.items.map(item => ({ ...item, key: item._id }))
        );
        return true;
      }
      return false;

    } catch (err) {
      toast.error("Error adding product: " + (err.response?.data?.message || err.message));
      return false;
    }
  };


    // Remove item
  const removeFromCart = async (itemKey) => {
    if (!pdata?._id || !itemKey) return;

    // Optimistic remove
    setcartdata(prev => prev.filter(item => item.key !== itemKey));

    try {
    const res = await axios.delete(
    `${API}/api/cart/item/${pdata._id}/${itemKey}`,
    { withCredentials: true }
  );
      if (!res.data.success) throw new Error();
      toast.success("Removed from cart");
    } catch (err) {
      toast.error("Failed to remove item");
      fetchCart(); // rollback
    }
  };

    // Update quantity
  const updateQuantity = async (itemKey, newQuantity) => {
    if (!pdata?._id || !itemKey) return;

    // Optimistic update
    setcartdata(prev => prev.map(item =>
      item.key === itemKey
        ? { ...item, quantity: Math.max(1, newQuantity) }
        : item
    ));

    try {
  await axios.put(
    `${API}/api/cart/update`,
    {
      userId: pdata._id,
      itemId: itemKey,
      quantity: newQuantity,
    },
    { withCredentials: true }
  );
      // Optional: refetch only if you don't trust local state
      // fetchCart();
    } catch (err) {
      toast.error("Failed to update quantity");
      fetchCart(); // rollback on error
    }
  };
  const clearCart = () => {
  setcartdata([]);
  setcarttotal(0);
  setitemcount(0);
};

    // Totals
    useEffect(() => {
      const total = cartdata.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      setcarttotal(total);
      setitemcount(cartdata.length);
    }, [cartdata]);
    

    return (
      <CartContext.Provider
        value={{
          pdata,
          setpdata,
          cartdata,
          fetchCart,
          addToCart,
          removeFromCart,
          updateQuantity,
          carttotal,
          itemcount,
           clearCart, 
        }}
      >
        {children}
      </CartContext.Provider>
    );
  };

  export const useCart = () => useContext(CartContext);
