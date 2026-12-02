import Reveal from "./components/Reveal";
import PageMeta from "./components/PageMeta";
import { Blogs, BlogArticle } from "./pages/Blogs";

import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

// ================= COMPONENTS =================

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsappButton from "./components/WhatsappButton";
import ScrollToTop from "./components/ScrollToTop";

// ================= MAIN PAGES =================

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";

// ================= SERVICE PAGES =================

import LocationStrategy from "./pages/LocationStrategy";
import MenuDevelopment from "./pages/MenuDevelopment";
import FinancialPlanning from "./pages/FinancialPlanning";
import KitchenSetup from "./pages/KitchenSetup";
import Licensing from "./pages/Licensing";
import RestaurantLaunch from "./pages/RestaurantLaunch";

// ================= 404 PAGE =================

const NotFound = () => {
  return (
    <main className="min-h-[65vh] flex items-center justify-center bg-background px-6 py-20">

      <div className="max-w-xl text-center">

        <h1 className="font-serif text-8xl sm:text-9xl text-secondary">
          404
        </h1>

        <h2 className="font-serif text-primary text-4xl mt-5">
          Page Not Found
        </h2>

        <p className="text-body leading-relaxed mt-5">
          The page you are looking for may have been moved
          or does not exist.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center bg-secondary text-white px-8 py-4 mt-8 text-sm font-semibold hover:bg-secondary-hover transition-colors rounded-lg"
        >
          Return to Homepage
        </Link>

      </div>

    </main>
  );
};

// ================= MAIN APPLICATION =================

const App = () => {
  return (

    <BrowserRouter>

      <ScrollToTop />
      <Reveal />
      <PageMeta />

      <div className="flex min-h-screen flex-col bg-surface">

        {/* Global Navbar */}

        <Navbar />

        {/* Website Pages */}

        <div className="flex-1">

          <Routes>

            {/* Main Pages */}

            <Route path="/" element={<Home />} />

            <Route
              path="/about"
              element={<AboutUs />}
            />

            <Route
              path="/services"
              element={<Services />}
            />

            <Route
              path="/contact"
              element={<ContactUs />}
            />

            {/* Individual Service Pages */}

            <Route
              path="/services/location-strategy"
              element={<LocationStrategy />}
            />

            <Route
              path="/services/menu-development"
              element={<MenuDevelopment />}
            />

            <Route
              path="/services/financial-planning"
              element={<FinancialPlanning />}
            />

            <Route
              path="/services/kitchen-setup"
              element={<KitchenSetup />}
            />

            <Route
              path="/services/licensing"
              element={<Licensing />}
            />

            <Route
              path="/services/restaurant-launch"
              element={<RestaurantLaunch />}
            />

            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogArticle />} />

            {/* 404 Fallback */}

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>

        </div>

        {/* Global Footer */}

        <Footer />

        {/* Floating WhatsApp Button */}

        <WhatsappButton />

      </div>

    </BrowserRouter>

  );
};

export default App;
