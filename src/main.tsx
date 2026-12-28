import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import "./TeamPage.css";
import App from "./App.tsx";
import ProductCategoryPage from "./ProductCategoryPage.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/products/:category" element={<ProductCategoryPage />} />
      <Route path="/:section" element={<App />} />
    </Routes>
  </HashRouter>,
);
