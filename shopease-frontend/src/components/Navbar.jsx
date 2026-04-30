import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="nav-brand">
        <ShoppingBag size={28} color="#3b82f6" />
        <span>ShopEase</span>
      </Link>

      <ul className="nav-links">
        <li><Link to="/" className={isActive('/')}>Home</Link></li>
        <li><Link to="/products" className={isActive('/products')}>Products</Link></li>
        <li><Link to="/categories" className={isActive('/categories')}>Categories</Link></li>
        <li><Link to="/about" className={isActive('/about')}>About</Link></li>
      </ul>

      <div className="nav-actions">
        <Search size={22} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
        <User size={22} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
        <Link to="/cart" className="cart-icon-wrapper">
          <ShoppingCart size={20} color="var(--text-primary)" />
          <span className="cart-badge">3</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
