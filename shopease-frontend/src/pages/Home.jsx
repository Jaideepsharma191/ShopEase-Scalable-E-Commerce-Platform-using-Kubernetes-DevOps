import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const products = [
  { id: 1, name: 'Quantum Pro Laptop', price: '$1299.00', rating: 4.8, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 2, name: 'Aero Noise-Cancelling Headphones', price: '$299.00', rating: 4.9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 3, name: 'Luminary Smartwatch Series X', price: '$349.00', rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 4, name: 'Zenith Wireless Earbuds', price: '$159.00', rating: 4.6, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
];

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ position: 'relative', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}>
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80&ixlib=rb-4.0.3" 
            alt="Hero Background" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }}
          />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, transparent, var(--bg-color))' }}></div>
        </div>
        
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h1 style={{ fontSize: '4rem', fontWeight: 700, marginBottom: '24px', letterSpacing: '-1px' }}>
            Discover <span className="text-gradient">Extraordinary</span> Products
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: 1.6 }}>
            ShopEase curates the finest tech and lifestyle products just for you. Explore our collection and redefine your everyday experience.
          </p>
          <Link to="/products" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem', borderRadius: '30px' }}>
            Shop the Flash Sale <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ padding: '80px 24px' }}>
        <h2 className="section-title">Featured <span className="text-gradient">Arrivals</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
          {products.map(product => (
            <div key={product.id} className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '220px', borderRadius: '12px', overflow: 'hidden', marginBottom: '20px' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>{product.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '16px' }}>
                <Star size={16} fill="#fbbf24" color="#fbbf24" />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{product.rating}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-color)' }}>{product.price}</span>
                <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
