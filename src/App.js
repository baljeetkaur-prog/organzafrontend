// src/App.jsx
import React from "react";
import Siteroutes from "./components/Siteroutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartProvider } from "./components/CartContext";
import { WishListProvider } from "./components/WishListContext";
import { CompareProvider } from "./components/CompareContext"; // ✅ import CompareProvider
import axios from "axios";
axios.defaults.withCredentials = true;

function App() {
  return (
    <CartProvider>
      <WishListProvider>
        <CompareProvider> {/* ✅ wrap CompareProvider here */}
          <Siteroutes />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </CompareProvider>
      </WishListProvider>
    </CartProvider>
  );
}

export default App;
