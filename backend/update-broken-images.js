const mongoose = require('mongoose');
const Product = require('./models/Product');

// Better image URLs for products
const imageUpdates = {
  'Hero Lectro H5 E-Cycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Hero Lectro H3+ E-Cycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'Hero Cycles F11 Mountain Bike': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70',
  'Hero Cycles NEXT Black Edition': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Atlas Gold Line MTB': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70',
  'Atlas City Rider': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'Hero Lectro Accessories Pack': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Xaipro Max 300 Kids Cycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Twinkle CuteGirl 20-inch Cycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Rocky Baby Pink 14T Cycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Hector Sky Blue 14T Bicycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Zoom Red 16T Bicycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Kick Pro Green 14T Cycle': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Xaipro Max 300 Sky Blue': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Hulk 20T BMX Double Disc': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Magnite Carr M Rim Red': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Firefox Bad Attitude 8 700C': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Firefox Dominator 24D': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Firefox Charger 29D': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Firefox Rapide 700C': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70'
};

async function updateBrokenImages() {
  try {
    await mongoose.connect('mongodb://localhost:27017/bicyclekart');
    console.log('✅ Connected to MongoDB');

    let updatedCount = 0;
    
    for (const [productName, newImageUrl] of Object.entries(imageUpdates)) {
      const result = await Product.updateOne(
        { name: productName },
        { $set: { image: newImageUrl } }
      );
      
      if (result.modifiedCount > 0) {
        console.log(`✅ Updated image for: ${productName}`);
        updatedCount++;
      } else {
        console.log(`⚠️  Product not found: ${productName}`);
      }
    }

    console.log(`\n🎉 Successfully updated ${updatedCount} product images!`);
    
    // Check for any remaining products with broken images
    const productsWithBrokenImages = await Product.find({
      $or: [
        { image: { $regex: /herolectro\.com/ } },
        { image: { $regex: /herocycles\.com/ } },
        { image: { $regex: /atlascycles\.com/ } }
      ]
    });

    if (productsWithBrokenImages.length > 0) {
      console.log('\n⚠️  Products with potentially broken images:');
      productsWithBrokenImages.forEach(product => {
        console.log(`   - ${product.name}: ${product.image}`);
      });
    }

    await mongoose.connection.close();
    console.log('✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

updateBrokenImages(); 