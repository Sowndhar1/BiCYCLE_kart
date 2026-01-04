const mongoose = require('mongoose');
const Product = require('./models/Product');

// Category-based image mappings with better, working URLs
const categoryImages = {
  'Road': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Mountain': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70',
  'Hybrid': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'City': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'Kids': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'E-Cycles': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Accessories': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70'
};

// Specific product image updates based on brand
const specificUpdates = {
  'Speedster': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Mountain King': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70',
  'Urban': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'TrailX': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70',
  'Cruiser': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'FunBikes': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
  'Runner': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
  'Explorer': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'Mini': 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70'
};

async function fixAllImages() {
  try {
    await mongoose.connect('mongodb://localhost:27017/bicyclekart');
    console.log('✅ Connected to MongoDB');

    // Get all products
    const products = await Product.find({});
    console.log(`📦 Found ${products.length} products to process`);

    let updatedCount = 0;
    let skippedCount = 0;

    for (const product of products) {
      let newImageUrl = null;
      let updateReason = '';

      // Check if current image is broken (contains problematic domains)
      const isBrokenImage = product.image && (
        product.image.includes('herolectro.com') ||
        product.image.includes('herocycles.com') ||
        product.image.includes('atlascycles.com') ||
        product.image.includes('firefoxbikes.com') ||
        product.image.includes('avoncycles.com') ||
        product.image.includes('leadercycles.com') ||
        product.image.includes('bing.net') ||
        product.image.includes('unsplash.com') ||
        product.image.includes('tse') ||
        product.image.includes('media-amazon.com')
      );

      if (isBrokenImage) {
        // Try brand-specific image first
        for (const [brand, imageUrl] of Object.entries(specificUpdates)) {
          if (product.brand && product.brand.includes(brand)) {
            newImageUrl = imageUrl;
            updateReason = `brand (${brand})`;
            break;
          }
        }

        // If no brand match, use category-based image
        if (!newImageUrl && product.category && categoryImages[product.category]) {
          newImageUrl = categoryImages[product.category];
          updateReason = `category (${product.category})`;
        }

        // If still no match, use a default image
        if (!newImageUrl) {
          newImageUrl = 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70';
          updateReason = 'default';
        }

        // Update the product
        await Product.updateOne(
          { _id: product._id },
          { $set: { image: newImageUrl } }
        );

        console.log(`✅ Updated: ${product.name} (${updateReason})`);
        updatedCount++;
      } else {
        // Check if image URL is valid (starts with http)
        if (!product.image || !product.image.startsWith('http')) {
          newImageUrl = categoryImages[product.category] || 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70';
          
          await Product.updateOne(
            { _id: product._id },
            { $set: { image: newImageUrl } }
          );

          console.log(`✅ Fixed invalid URL: ${product.name}`);
          updatedCount++;
        } else {
          skippedCount++;
        }
      }
    }

    console.log(`\n🎉 Summary:`);
    console.log(`   ✅ Updated: ${updatedCount} products`);
    console.log(`   ⏭️  Skipped: ${skippedCount} products (already have good images)`);
    console.log(`   📊 Total processed: ${products.length} products`);

    // Show final status
    const finalProducts = await Product.find({});
    const productsWithGoodImages = finalProducts.filter(p => 
      p.image && 
      p.image.startsWith('http') && 
      !p.image.includes('herolectro.com') &&
      !p.image.includes('herocycles.com') &&
      !p.image.includes('atlascycles.com') &&
      !p.image.includes('firefoxbikes.com') &&
      !p.image.includes('avoncycles.com') &&
      !p.image.includes('leadercycles.com') &&
      !p.image.includes('bing.net') &&
      !p.image.includes('unsplash.com') &&
      !p.image.includes('tse') &&
      !p.image.includes('media-amazon.com')
    );

    console.log(`\n📈 Final status: ${productsWithGoodImages.length}/${finalProducts.length} products have good images`);

    await mongoose.connection.close();
    console.log('✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixAllImages(); 