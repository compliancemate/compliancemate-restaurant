import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Services from './pages/Services.jsx';
import ContactUs from './pages/ContactUs.jsx';
import LocationStrategy from './pages/LocationStrategy.jsx';
import MenuDevelopment from './pages/MenuDevelopment.jsx';
import FinancialPlanning from './pages/FinancialPlanning.jsx';
import KitchenSetup from './pages/KitchenSetup.jsx';
import Licensing from './pages/Licensing.jsx';
import RestaurantLaunch from './pages/RestaurantLaunch.jsx';
import { Blogs, BlogArticle } from './pages/Blogs.jsx';
export { getPageMeta, metadataTags } from './components/PageMeta.jsx';

// Eager imports are restricted to the server build. The browser retains
// its original lazy-loaded route chunks and interactive 3D studio.
const staticPages = { AboutUs, Services, ContactUs, LocationStrategy, MenuDevelopment, FinancialPlanning, KitchenSetup, Licensing, RestaurantLaunch, Blogs, BlogArticle };
export function render(pathname) {
  return renderToString(<React.StrictMode><App location={pathname} staticPages={staticPages} /></React.StrictMode>);
}
