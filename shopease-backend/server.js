require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Product = require('./models/Product');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongodb-service:27017/shopease'; // Will be resolved in K8s

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI).then(() => {
  console.log('Connected to MongoDB');
  seedDatabase();
}).catch(err => {
  console.error('Failed to connect to MongoDB', err);
});

// Seed data function to ensure DB is prepopulated for the test
async function seedDatabase() {
  try {
    const count = await Product.countDocuments();
    if (count < 6) {
      await Product.deleteMany({});
      const initialProducts = [
        { name: 'Quantum Pro Laptop', description: 'High-performance laptop', price: 1299.00, category: 'Laptops', rating: 4.8, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80' },
        { name: 'Aero Noise-Cancelling Headphones', description: 'Over-ear headphones', price: 299.00, category: 'Audio', rating: 4.9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
        { name: 'Luminary Smartwatch Series X', description: 'Smartwatch series', price: 349.00, category: 'Wearables', rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
        { name: 'UltraVision 4K Monitor', description: '32-inch 4K UHD reference monitor', price: 699.00, category: 'Displays', rating: 4.9, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80' },
        { name: 'ErgoFlex Mechanical Keyboard', description: 'Wireless ergonomic RGB keyboard', price: 149.00, category: 'Accessories', rating: 4.6, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80' },
        { name: 'Titan Gaming Mouse', description: 'Ultralight wireless gaming mouse', price: 89.00, category: 'Accessories', rating: 4.8, image: 'https://images.unsplash.com/photo-1527814050087-379381547969?w=400&q=80' }
      ];
      await Product.insertMany(initialProducts);
      console.log('Database seeded with initial products');
    }
  } catch(e) { console.error('Error seeding data', e); }
}

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date() });
});

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Server details' });
  }
});

app.post('/api/orders', (req, res) => {
  // Dummy order checkout flow
  const { items, total } = req.body;
  if (!items) return res.status(400).json({ error: 'Items required' });
  
  res.status(201).json({ 
    message: 'Order created successfully', 
    orderId: `ORD-${Math.floor(Math.random()*10000)}`,
    status: 'Processing'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
