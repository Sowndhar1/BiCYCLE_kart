const mongoose = require('mongoose');
const Product = require('./models/Product');

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bicycleKart';

async function testDB() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
    
    // Check if there are any products
    const count = await Product.countDocuments();
    console.log(`Current products in database: ${count}`);
    
    if (count === 0) {
      console.log('Adding a test product...');
      const testProduct = new Product({
        name: 'Test Bike',
        image: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=600&q=80',
        price: 15000,
        brand: 'TestBrand',
        category: 'Road',
        rating: 4.5,
        numReviews: 5,
        description: 'A test bicycle',
        countInStock: 10
      });
      
      await testProduct.save();
      console.log('✅ Test product added successfully');
    }
    
    // List all products
    const products = await Product.find({});
    console.log('All products:', products);
    
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (err) {
    console.error('❌ Error:', err);
  }
}

testDB(); 