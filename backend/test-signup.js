const mongoose = require('mongoose');
const User = require('./models/User');

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bicycleKart';

async function testSignup() {
  try {
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const testUser = new User({
      firstName: 'Sowndhar',
      lastName: 'SV',
      username: 'sowndhar.sv',
      email: 'sowndhar@gmail.com',
      phone: '1234567890',
      password: 'TestPass123!'
    });

    console.log('Testing user data:', testUser);
    
    // Validate the user data
    const validationError = testUser.validateSync();
    if (validationError) {
      console.error('❌ Validation error:', validationError.message);
      return;
    }

    // Try to save
    const savedUser = await testUser.save();
    console.log('✅ User saved successfully:', savedUser._id);
    
    await mongoose.connection.close();
  } catch (err) {
    console.error('❌ Error:', err.message);
    console.error('Full error:', err);
  }
}

testSignup(); 