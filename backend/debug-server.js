const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./models/Product');

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bicycleKart';
console.log('Connecting to MongoDB at:', mongoUri);

mongoose.connect(mongoUri)
  .then(async () => {
    console.log('✅ MongoDB Connected to bicycleKart');
    
    // Test the connection by checking products
    const count = await Product.countDocuments();
    console.log(`📊 Found ${count} products in database`);
    
    if (count > 0) {
      const products = await Product.find({}).limit(3);
      console.log('Sample products:', products.map(p => ({ name: p.name, price: p.price })));
    }
  })
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Test route
app.get('/api/products', async (req, res) => {
  try {
    console.log('API called - fetching products...');
    const products = await Product.find({});
    console.log(`Returning ${products.length} products`);
    res.json(products);
  } catch (err) {
    console.error('API Error:', err);
    res.status(500).json({ message: err.message });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Debug server running on http://localhost:${PORT}`);
}); 