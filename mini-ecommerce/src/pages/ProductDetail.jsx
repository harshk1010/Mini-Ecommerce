import React from 'react'
import { useParams, Link } from 'react-router-dom'
import products from '../data/products'
const ProductDetail = () => {
    const {slug} = useParams();
  
    const product = products.find((item) => item.slug === slug);
    if(!product) {
        return (
            <div style={{padding: '20px'}}>
                <h1>Product Not Found</h1>
                <p>The product you are looking for does not exist.</p>
                <Link to='/'>Go to Home</Link>
            </div>
        );
    }
    return (
        <div style={{padding: '20px'}}>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <h3>Price: ${product.price}</h3>
        <Link to = '/products'>Back to Products</Link>
        </div>
    )
  
};

export default ProductDetail