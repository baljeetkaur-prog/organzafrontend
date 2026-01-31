// src/hooks/useFetchCart.jsx
import { useContext, useEffect, useState } from "react";
import { useCart } from "../components/contexts/CartContext"; // your cart context
import { toast } from "react-toastify";
import axios from "axios";

const useFetchCart = () => {
  const { pdata, setcarttotal, setitemcount } = useCart();
  const [cartdata, setcartdata] = useState([]);
  const [loading, setLoading] = useState(false);
  const API=process.env.REACT_APP_APIURL; 

  const fetchcart = async () => {
    if (!pdata) return; // only fetch if user is logged in
    try {
      setLoading(true);
      const response = await axios.get(`${API}/api/cart/${pdata._id}`);
      if (response.status >= 200 && response.status < 300) {
        setcartdata(response.data.items || []);
      } else {
        toast.error("Some error occurred, try again");
      }
    } catch (err) {
      toast.error("Error occurred: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update cart totals whenever cartdata changes
  useEffect(() => {
    if (cartdata.length !== 0) {
      setcarttotal(cartdata.reduce((acc, item) => acc + item.price * item.quantity, 0));
      setitemcount(cartdata.length);
    } else {
      setcarttotal(0);
      setitemcount(0);
    }
  }, [cartdata, setcarttotal, setitemcount]);

  return {
    cartdata,
    fetchcart,
    loading,
    setcartdata, // optional if you want to update locally
  };
};

export default useFetchCart;
