import Reveal from "./components/Reveal";
import PageMeta from "./components/PageMeta";



import React, {lazy, Suspense} from "react";

import {
  BrowserRouter,
  StaticRouter,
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
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Services = lazy(() => import("./pages/Services"));
const ContactUs = lazy(() => import("./pages/ContactUs"));

// ================= SERVICE PAGES =================

const LocationStrategy = lazy(() => import("./pages/LocationStrategy"));
const MenuDevelopment = lazy(() => import("./pages/MenuDevelopment"));
const FinancialPlanning = lazy(() => import("./pages/FinancialPlanning"));
const KitchenSetup = lazy(() => import("./pages/KitchenSetup"));
const Licensing = lazy(() => import("./pages/Licensing"));
const RestaurantLaunch = lazy(() => import("./pages/RestaurantLaunch"));

const Blogs = lazy(() => import("./pages/Blogs").then(m => ({default: m.Blogs})));
const BlogArticle = lazy(() => import("./pages/Blogs").then(m => ({default: m.BlogArticle})));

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

const App = ({ location, staticPages } = {}) => {
  const Pages = { AboutUs, Services, ContactUs, LocationStrategy, MenuDevelopment, FinancialPlanning, KitchenSetup, Licensing, RestaurantLaunch, Blogs, BlogArticle, ...staticPages };
  const Router = location == null ? BrowserRouter : StaticRouter;
  const routerProps = location == null ? {} : { location };
  return (

    <Router {...routerProps}>

      <ScrollToTop />
      <PageMeta />

      <div className="flex min-h-screen flex-col bg-surface">

        {/* Global Navbar */}

        <Navbar />

        {/* Website Pages */}

        <div className="flex-1">

          <Suspense fallback={<div role="status" className="container-wide min-h-[65vh] py-24 text-primary">Loading page…</div>}>
          <Routes>

            {/* Main Pages */}

            <Route path="/" element={<Home />} />

            <Route
              path="/about"
              element={<Pages.AboutUs />}
            />

            <Route
              path="/services"
              element={<Pages.Services />}
            />

            <Route
              path="/contact"
              element={<Pages.ContactUs />}
            />

            {/* Individual Service Pages */}

            <Route
              path="/services/location-strategy"
              element={<Pages.LocationStrategy />}
            />

            <Route
              path="/services/menu-development"
              element={<Pages.MenuDevelopment />}
            />

            <Route
              path="/services/financial-planning"
              element={<Pages.FinancialPlanning />}
            />

            <Route
              path="/services/kitchen-setup"
              element={<Pages.KitchenSetup />}
            />

            <Route
              path="/services/licensing"
              element={<Pages.Licensing />}
            />

            <Route
              path="/services/restaurant-launch"
              element={<Pages.RestaurantLaunch />}
            />

            <Route path="/blogs" element={<Pages.Blogs />} />
            <Route path="/blogs/:slug" element={<Pages.BlogArticle />} />

            {/* 404 Fallback */}

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>
          <Reveal />
          </Suspense>

        </div>

        {/* Global Footer */}

        <Footer />

        {/* Floating WhatsApp Button */}

        <WhatsappButton />

      </div>

    </Router>

  );
};

export default App;
