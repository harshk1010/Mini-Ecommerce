import React from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";   

const Home = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h2>{product.name}</h2>
          <p>Price: ₹{product.price}</p>

          <Link to={`/product/${product.slug}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default Home;
