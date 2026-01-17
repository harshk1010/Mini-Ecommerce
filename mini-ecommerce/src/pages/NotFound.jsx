import React from 'react'

const NotFound = () => {
  return (
    <div style={{padding: '20px', textAlign: 'center'}}>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to = '/'>Go to Home</Link>
    </div>
  );
};

export default NotFound