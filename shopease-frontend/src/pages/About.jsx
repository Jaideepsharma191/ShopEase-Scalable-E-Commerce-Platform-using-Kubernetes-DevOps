import React from 'react';

const About = () => {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="section-title text-gradient">About ShopEase</h1>
      
      <div className="glass-card" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Project Information</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.2rem', lineHeight: '1.8' }}>
          ShopEase is a premium cloud-native e-commerce project leveraging Kubernetes, Docker, and full-stack Javascript architecture.
        </p>

        <div style={{ marginTop: '40px', borderTop: '1px solid var(--border-color)', paddingTop: '30px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--accent-color)' }}>Creator Details</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
            <div className="glass" style={{ padding: '15px 30px', borderRadius: 'var(--radius-sm)', width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Name:</span>
              <span style={{ fontWeight: '600' }}>jaideep</span>
            </div>
            <div className="glass" style={{ padding: '15px 30px', borderRadius: 'var(--radius-sm)', width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Email:</span>
              <span style={{ fontWeight: '600' }}>jaideeppandat7@gmail.com</span>
            </div>
            <div className="glass" style={{ padding: '15px 30px', borderRadius: 'var(--radius-sm)', width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Mobile:</span>
              <span style={{ fontWeight: '600' }}>9053776191</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
