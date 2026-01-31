import Blogsection from "./Blogsection";
import Brands from "./Brands";
import Carousel from "./Carousel";
import Newsletter from "./Newsletter";
import OfferSection from "./OfferSection";
import Servicesection from "./Servicesection";
import Specialproducts from "./Specialproducts";
import Testimonial from "./Testimonial";
import TopCategories from "./TopCategories";
import TrendingProducts from "./TrendingProducts";
import { Helmet } from "react-helmet";
const Home=()=>{
    return(
        <>
      <Helmet>
        <title>
          Organza – Online Grocery Shopping for Fresh Fruits, Vegetables & Daily Needs
        </title>

        <meta
          name="description"
          content="Organza is your trusted online grocery store offering fresh fruits, vegetables, daily essentials, best prices, fast delivery, and secure shopping."
        />

        <meta
          name="keywords"
          content="online grocery store, buy groceries online, fresh vegetables, fruits online, daily essentials, Organza grocery"
        />
      </Helmet>
        <Carousel/>
    <TopCategories/>
    <OfferSection/>
    <TrendingProducts/>
    <Testimonial/>
    <Servicesection/>
    <Specialproducts/>
    <Brands/>
    <Blogsection/>
    <Newsletter/>
        </>
    )
}
export default Home;