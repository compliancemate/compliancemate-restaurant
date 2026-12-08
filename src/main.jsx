import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const root = document.getElementById("root");
const app = <React.StrictMode><App /></React.StrictMode>;
// Only hydrate markup generated for this exact route. Dev and custom 404s
// still mount normally, avoiding a route mismatch.
if (root.hasChildNodes() && root.dataset.prerenderedPath === window.location.pathname) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
