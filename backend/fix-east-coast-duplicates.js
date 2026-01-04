const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function fixEastCoastDuplicates() {
  try {
    // Update East Coast Hustle 21 Speed with a unique image
    await Product.updateOne(
      { name: { $regex: /East Coast Hustle 21 Speed/i } },
      { 
        image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/s/x/hulk-20t-bmx-double-disc-fat-tyres-premium-quality-semi-original-imaha69yfnnc76eg.jpeg?q=70'
      }
    );
    console.log('Updated East Coast Hustle 21 Speed with unique image');

    // Update East Coast Legend 24T with a unique image
    await Product.updateOne(
      { name: { $regex: /East Coast Legend 24T/i } },
      { 
        image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/u/f/l/drift-24t-kids-multi-speed-gear-cycle-for-boys-girls-age-9-to-13-original-imah8kbg2hdz2d68.jpeg?q=70'
      }
    );
    console.log('Updated East Coast Legend 24T with unique image');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error fixing East Coast duplicates:', error);
    mongoose.connection.close();
  }
}

fixEastCoastDuplicates(); 