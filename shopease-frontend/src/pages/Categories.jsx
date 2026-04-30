import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
    { name: 'Laptops', icon: '💻', count: 12 },
    { name: 'Audio', icon: '🎧', count: 8 },
    { name: 'Wearables', icon: '⌚', count: 15 },
    { name: 'Displays', icon: '🖥️', count: 5 },
    { name: 'Accessories', icon: '🖱️', count: 24 },
  ];

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="section-title text-gradient">Browse by Category</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '24px',
        marginTop: '40px'
      }}>
        {categories.map((cat, index) => (
          <Link to="/products" key={index} className="glass-card" style={{ padding: '30px', textAlign: 'center', display: 'block' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>{cat.icon}</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{cat.name}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{cat.count} Products</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
