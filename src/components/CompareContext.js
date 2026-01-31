// CompareContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  // Load from localStorage on mount
  const [compareItems, setCompareItems] = useState(() => {
    const saved = localStorage.getItem("compareItems");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever compareItems changes
  useEffect(() => {
    localStorage.setItem("compareItems", JSON.stringify(compareItems));
  }, [compareItems]);

  const addToCompare = (product) => {
    if (compareItems.find((item) => item._id === product._id)) {
      toast.info("Already added for comparison");
      return;
    }

    if (compareItems.length >= 3) {
      toast.error("You can only compare up to 3 products");
      return;
    }

    setCompareItems((prev) => [...prev, product]);
    toast.success("Product added for comparison");
  };

  const removeFromCompare = (id) => {
    setCompareItems((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCompare = () => {
    setCompareItems([]);
    toast.info("Compare list cleared");
  };

  return (
    <CompareContext.Provider
      value={{ compareItems, addToCompare, removeFromCompare, clearCompare }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return context;
};