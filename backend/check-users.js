const mongoose = require('mongoose');
const User = require('./models/User');

const mongoUri = 'mongodb://localhost:27017/bicycleKart';

async function checkUsers() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
    
    // Count users
    const userCount = await User.countDocuments();
    console.log(`📊 Found ${userCount} users in database`);
    
    if (userCount > 0) {
      // Get all users (without password for security)
      const users = await User.find({}).select('-password');
      console.log('\n👥 All Users:');
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. User Details:`);
        console.log(`   Name: ${user.firstName} ${user.lastName}`);
        console.log(`   Username: ${user.username}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Phone: ${user.phone}`);
        console.log(`   Created: ${user.createdAt}`);
        console.log(`   ID: ${user._id}`);
      });
    } else {
      console.log('\n❌ No users found in database');
      console.log('💡 Try creating a new user through your signup form');
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  } catch (err) {
    console.error('❌ Error:', err);
  }
}

checkUsers(); 