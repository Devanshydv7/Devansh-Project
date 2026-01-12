import Hero from "../Components/Hero";
import CarCategory from "../Components/CarCategory";
import PopularBrands from "../Components/PopularBrands";
import EasyCarInspection from "../Components/EasyCarInspection";
import WhyChooseUs from "../Components/WhyChooseUs";
import HowItWork from "../Components/HowItWork";
import SellYourCar from "../Components/SellYourCar";
import CustomerReview from "../Components/CustomerReview";
import LatestBlog from "../Components/LatestBlog";
import NewsLetter from "../Components/NewsLetter";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Header from "../Components/Header";

function Home() {
  return (
    <>
      {/* <Header />
      <Navbar /> */}
      <Hero />
      <CarCategory />
      <PopularBrands />
      <EasyCarInspection />
      <WhyChooseUs />
      <HowItWork />
      <SellYourCar />
      <CustomerReview />
      <LatestBlog />
      {/* <NewsLetter />
      
      <Footer /> */}
       
    </>
  );
}

export default Home;
