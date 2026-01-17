import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import ProductDetail from "./components/ProductDetail";
import NotFound from "./components/NotFound";
import ProductCard from "./components/ProductCard";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/product-detail" element={<ProductDetail />} />

        <Route path="/products" element={<Products />} />

        <Route path="/productcard" element={<ProductCard />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
