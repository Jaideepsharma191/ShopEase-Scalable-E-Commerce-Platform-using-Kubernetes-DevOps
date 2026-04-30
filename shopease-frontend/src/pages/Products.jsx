import { useState } from 'react';
import { Filter, Star } from 'lucide-react';

const allProducts = [
  { id: 1, name: 'Quantum Pro Laptop', price: '$1299.00', category: 'Laptops', rating: 4.8, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80' },
  { id: 2, name: 'Aero Noise-Cancelling Headphones', price: '$299.00', category: 'Audio', rating: 4.9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
  { id: 3, name: 'Luminary Smartwatch Series X', price: '$349.00', category: 'Wearables', rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { id: 4, name: 'Zenith Wireless Earbuds', price: '$159.00', category: 'Audio', rating: 4.6, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80' },
  { id: 5, name: 'Nova Mechanical Keyboard', price: '$129.00', category: 'Accessories', rating: 4.5, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80' },
  { id: 6, name: 'Pulse Bluetooth Speaker', price: '$89.00', category: 'Audio', rating: 4.4, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80' },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Laptops', 'Audio', 'Wearables', 'Accessories'];

  const filteredProducts = activeCategory === 'All' ? allProducts : allProducts.filter(p => p.category === activeCategory);

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', display: 'flex', gap: '40px' }}>
      
      {/* Sidebar Filters */}
      <aside style={{ width: '250px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
          <Filter size={20} color="var(--accent-color)" />
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Filters</h2>
        </div>
        
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '16px', color: 'var(--text-secondary)' }}>Categories</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {categories.map(cat => (
              <li key={cat}>
                <button 
                  onClick={() => setActiveCategory(cat)}
                  style={{ 
                    background: 'transparent', 
                    border: 'none', 
                    color: activeCategory === cat ? 'var(--accent-color)' : 'var(--text-primary)', 
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: activeCategory === cat ? 600 : 400,
                    transition: 'color var(--transition-fast)',
                    textAlign: 'left'
                  }}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>

          <div style={{ margin: '32px 0 16px', height: '1px', background: 'var(--border-color)' }}></div>
          
          <h3 style={{ fontSize: '1rem', marginBottom: '16px', color: 'var(--text-secondary)' }}>Price Range</h3>
          <input type="range" min="0" max="2000" style={{ width: '100%', accentColor: 'var(--accent-color)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span>$0</span>
            <span>$2000+</span>
          </div>
        </div>
      </aside>

      {/* Main product grid */}
      <main style={{ flexGrow: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>{activeCategory} Products</h1>
          <span style={{ color: 'var(--text-secondary)' }}>Showing {filteredProducts.length} results</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {filteredProducts.map(product => (
            <div key={product.id} className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '200px', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>{product.category}</span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>{product.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '16px' }}>
                <Star size={14} fill="#fbbf24" color="#fbbf24" />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{product.rating}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>{product.price}</span>
                <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;
