import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import CartSidebar from "./components/CartSidebar/CartSidebar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Products/Products";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";
import Mens from "./components/Mens/Mens";
import Kids from "./components/Kids/Kids";
import Womens from "./components/Womens/Womens";

const App = () => {
  const [orderPopup, setOrderPopup] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const handleOrderPopup = () => setOrderPopup((s) => !s);
  const handleCartOpen = () => setCartOpen(true);
  const handleCartClose = () => setCartOpen(false);

  useEffect(() => {
    AOS.init({ offset: 100, duration: 800, easing: "ease-in-sine", delay: 100 });
    AOS.refresh();
  }, []);

  return (
    <Router>
      <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
        <Navbar onCartOpen={handleCartOpen} />

        <CartSidebar open={cartOpen} onClose={handleCartClose} />

        <div className="pt-24">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero handleOrderPopup={handleOrderPopup} />
                  <TopProducts />
                  <Products />
                  <Banner />
                  <Subscribe />
                  <Testimonials />
                  <Footer />
                </>
              }
            />
            <Route path="/mens" element={<Mens />} />
            <Route path="/kids" element={<Kids />} />
            <Route path="/womens" element={<Womens />} />
          </Routes>
        </div>

        <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
      </div>
    </Router>
  );
};

export default App;
