import React, { useEffect, useState, useMemo } from "react";
import { products as productData } from "../data/products";
import ProductCard from "./ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    setTimeout(() => {
      setProducts(productData);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchName = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "All" || product.category === category;

      return matchName && matchCategory;
    });
  }, [products, search, category]);

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading Products...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Products</h1>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "100%",
          marginBottom: "10px",
        }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "8px", marginBottom: "20px", width: "100%" }}
      >
        <option value="All">All</option>
        <option value="Mobiles">Mobiles</option>
        <option value="Laptops">Laptops</option>
      </select>

      {filteredProducts.length === 0 ? (
        <h3>No products found.</h3>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
