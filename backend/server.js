const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const orderRoutes = require('./routes/order');
const addressRoutes = require('./routes/address');

// Load environment variables from .env file
dotenv.config();

// Initialize express app
const app = express();

// ───────────── MIDDLEWARE ─────────────
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Parse incoming JSON

// ───────────── DATABASE ─────────────
// Try multiple MongoDB connection options
const mongoOptions = [
  'mongodb://localhost:27017/bicycleKart',
  'mongodb+srv://bicyclekart:bicyclekart123@cluster0.mongodb.net/bicycleKart?retryWrites=true&w=majority',
  process.env.MONGO_URI
].filter(Boolean);

console.log('🔍 Attempting to connect to MongoDB...');

async function connectToMongoDB() {
  for (let i = 0; i < mongoOptions.length; i++) {
    const mongoUri = mongoOptions[i];
    try {
      console.log(`📡 Trying connection ${i + 1}/${mongoOptions.length}: ${mongoUri.substring(0, 50)}...`);
      
      await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000, // 5 second timeout
      });
      
      console.log('✅ MongoDB Connected Successfully!');
      
      // Test the connection by checking products
      const Product = require('./models/Product');
      const count = await Product.countDocuments();
      console.log(`📊 Found ${count} products in database`);
      
      // If no products, seed the database
      if (count === 0) {
        console.log('🌱 No products found, seeding database...');
        try {
          require('./seeder');
        } catch (seederError) {
          console.log('⚠️ Seeder not available, continuing without seeding');
        }
      }
      
      return; // Success, exit the function
      
    } catch (error) {
      console.log(`❌ Connection ${i + 1} failed: ${error.message}`);
      if (i === mongoOptions.length - 1) {
        // Last attempt failed
        console.error('\n🚨 All MongoDB connection attempts failed!');
        console.log('\n💡 Solutions:');
        console.log('1. Install MongoDB locally: https://www.mongodb.com/try/download/community');
        console.log('2. Or use MongoDB Atlas: https://www.mongodb.com/atlas');
        console.log('3. Or create a .env file with MONGO_URI=your_connection_string');
        console.log('\n🔄 Starting server without database (some features may not work)...');
      }
    }
  }
}

// Connect to MongoDB
connectToMongoDB();

// ───────────── ROUTES ─────────────
app.use('/api', authRoutes); // signup route: /api/signup
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/addresses', addressRoutes);

// Test route to check if server is running
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'BicycleKart API is running! 🚲',
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// ───────────── ERROR HANDLING ─────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// ───────────── SERVER START ─────────────
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🌐 Frontend should be running on http://localhost:3000`);
  console.log(`📱 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/api/test`);
});
