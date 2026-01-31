import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Products from "./Products";
import Productdetail from "./Productdetail";
import Cart from "./Cart";
import Register from "./Register";
import Login from "./Login";
import Wishlist from "./Wishlist";
import Compare from "./Compare";
import Checkout from "./Checkout";
import ChangePassword from "./Changepassword";
import OrderSummary from "./OrderSummary";
import OrderHistory from "./OrderHistory";
import ProductReviews from "./ProductReviews";
import BlogsPage from "./BlogPage";
import BlogsDetailPage from "./BlogDetailPage";
import AboutUs from "./AboutUs";
import ContactUs from "./ContactUs";
import Faq from "./FAQ";
import FAQ from "./FAQ";
import PrivacyPolicy from "./PrivacyPolicy";
import ReturnPolicy from "./ReturnPolicy";
import TermsConditions from "./TermsConditions";

const Siteroutes = () => {
  const location = useLocation();

  // Pages that should NOT show header/footer
  const hideHeaderFooter = ["/register", "/login"];

  const shouldHide = hideHeaderFooter.includes(location.pathname);

  return (
    <>
      {!shouldHide && <Header />}

      <main style={{ minHeight: "70vh", padding: "0px 0" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:slug" element={<Productdetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/wishlist" element={<Wishlist/>}/>
          <Route path="/product-comparison" element={<Compare/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/change-password" element={<ChangePassword/>}/>
          <Route path="/products/:categoryName" element={<Products />} />
          <Route path="/order-success/:orderId" element={<OrderSummary />} />
          <Route path="/order-history" element={<OrderHistory/>}/>
        <Route path="/product-review/:productId" element={<ProductReviews />} />
        <Route path="/blogs" element={<BlogsPage/>}/>
        <Route path="/blog/:slug" element={<BlogsDetailPage />} />
        <Route path="/about-us" element={<AboutUs/>}/>
        <Route path="/contact-us" element={<ContactUs/>}/>
        <Route path="/faq" element={<FAQ/>}/>
        <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
        <Route path="/return-policy" element={<ReturnPolicy/>}/>
        <Route path="/terms-and-conditions" element={<TermsConditions/>}/>

        </Routes>
      </main>

      {!shouldHide && <Footer />}
    </>
  );
};

export default Siteroutes;
