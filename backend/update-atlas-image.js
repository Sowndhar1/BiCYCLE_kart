const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function updateAtlasImage() {
  try {
    // Update Atlas Gold Line MTB image
    const result = await Product.updateOne(
      { name: { $regex: /Atlas Gold Line MTB/i } },
      { 
        image: 'https://m.media-amazon.com/images/I/518KY6f65GL.jpg'
      }
    );
    
    console.log(`Updated Atlas Gold Line MTB image: ${result.modifiedCount} product(s) modified`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error updating Atlas image:', error);
    mongoose.connection.close();
  }
}

updateAtlasImage(); 