const mongoose = require('mongoose');
const Product = require('./models/Product');

async function quickFixImages() {
  try {
    await mongoose.connect('mongodb://localhost:27017/bicyclekart');
    console.log('✅ Connected to MongoDB');

    // Update all products with better images
    const updates = [
      {
        filter: { category: 'Road' },
        update: { image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70' }
      },
      {
        filter: { category: 'Mountain' },
        update: { image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70' }
      },
      {
        filter: { category: 'Hybrid' },
        update: { image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70' }
      },
      {
        filter: { category: 'Kids' },
        update: { image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70' }
      }
    ];

    let totalUpdated = 0;

    for (const update of updates) {
      const result = await Product.updateMany(update.filter, update.update);
      console.log(`✅ Updated ${result.modifiedCount} ${update.filter.category} products`);
      totalUpdated += result.modifiedCount;
    }

    console.log(`\n🎉 Total products updated: ${totalUpdated}`);

    // Show final products
    const products = await Product.find({});
    console.log(`\n📦 Current products in database: ${products.length}`);
    products.forEach(product => {
      console.log(`   - ${product.name} (${product.category}): ${product.image.substring(0, 50)}...`);
    });

    await mongoose.connection.close();
    console.log('✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

quickFixImages(); 