import React from 'react'
import { Link } from 'react-router-dom'
const ProductCard = ({ product }) => {
  return (
    <div style={{
        border: '1px solid #ccc',
        padding : '10px',
        marginBottom : '10px'
    }} 
    >
        <h2>{product.name}</h2>
        <p>Price: ${product.price}</p>
        <Link to = {`/product-detail/${product.id}`}>View Details</Link>
        </div>
  )
}

export default ProductCard