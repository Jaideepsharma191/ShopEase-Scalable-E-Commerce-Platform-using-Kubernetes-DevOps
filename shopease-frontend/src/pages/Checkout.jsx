import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

const Checkout = () => {
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="container animate-fade-in" style={{ padding: '80px 24px', textAlign: 'center', maxWidth: '600px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', marginBottom: '24px' }}>
          <CheckCircle size={40} color="var(--success-color)" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Order Confirmed!</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '40px' }}>
          Thank you for exploring ShopEase. Your order #ORD-8472-X9 is being processed and will be shipped shortly.
        </p>
        <button className="btn-primary" onClick={() => window.location.href = '/'}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', maxWidth: '1000px' }}>
      <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '40px' }}>Secure Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px' }}>
        
        {/* Checkout Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Shipping Form */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '24px' }}>Shipping Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <input type="text" placeholder="First Name" style={inputStyle} />
              <input type="text" placeholder="Last Name" style={inputStyle} />
              <input type="email" placeholder="Email Address" style={{ ...inputStyle, gridColumn: 'span 2' }} />
              <input type="text" placeholder="Address line 1" style={{ ...inputStyle, gridColumn: 'span 2' }} />
              <input type="text" placeholder="City" style={inputStyle} />
              <input type="text" placeholder="Postal Code" style={inputStyle} />
            </div>
          </div>

          {/* Payment Form (Dummy) */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '24px' }}>Payment Method</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input type="text" placeholder="Card Number" style={inputStyle} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <input type="text" placeholder="MM/YY" style={inputStyle} />
                <input type="text" placeholder="CVC" style={inputStyle} />
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary & Pay */}
        <div className="glass-card" style={{ padding: '32px', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '24px' }}>Summary</h2>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
            <span>Items (3)</span>
            <span>$1897.00</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
            <span>Shipping</span>
            <span>$15.00</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', color: 'var(--text-secondary)' }}>
            <span>Tax</span>
            <span>$151.76</span>
          </div>
          
          <div style={{ height: '1px', background: 'var(--border-color)', marginBottom: '24px' }}></div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--accent-color)' }}>$2063.76</span>
          </div>

          <button className="btn-primary" style={{ width: '100%', padding: '16px' }} onClick={() => setOrdered(true)}>
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
};

const inputStyle = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid var(--border-color)',
  padding: '14px 16px',
  borderRadius: '8px',
  color: 'var(--text-primary)',
  fontFamily: 'Outfit',
  fontSize: '1rem',
  outline: 'none'
};

export default Checkout;
