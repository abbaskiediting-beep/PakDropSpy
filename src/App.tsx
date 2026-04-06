import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import ProductFinder from "./pages/ProductFinder";
import ProductAnalyzer from "./pages/ProductAnalyzer";
import AdGenerator from "./pages/AdGenerator";
import TrendingProducts from "./pages/TrendingProducts";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/finder" element={<ProductFinder />} />
          <Route path="/analyzer" element={<ProductAnalyzer />} />
          <Route path="/ad-generator" element={<AdGenerator />} />
          <Route path="/trending" element={<TrendingProducts />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Terms />} />
        </Routes>
      </Layout>
    </Router>
  );
}
