const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Unique images for different products
const uniqueImages = [
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/m/i/v/rapide-700c-18-firefox-76-21-gear-original-imah28muycnhcxdb.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/c/6/b/gypsy-700c-18-firefox-76-21-gear-original-imah28mczqupw5h7.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/s/x/hulk-20t-bmx-double-disc-fat-tyres-premium-quality-semi-original-imaha69yfnnc76eg.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/f/b/9/buke-rider-27-5t-stylish-green-mtb-with-suspension-and-disc-original-imah89gvzna2ptgx.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/c/v/7/buke-warrior-27-5t-mtb-hybrid-steel-frame-fork-rigid-front-rear-original-imah89gwnmarkcts.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/c/u/buke-volt-mtb-17-5-inch-steel-frame-26-17-5-avon-28-5-21-gear-original-imah89gwvjqpqtew.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/a/0/s/buke-draco-mtb-18-5inch-steel-frame-26-18-5-avon-24-13-single-original-imah8bhf9yyrvtzx.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/l/z/t/buke-thrust-mtb-bicycle-17-5-frame-hybrid-city-bike-26-17-5-avon-original-imah8ag8euuvhpv8.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/c/d/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-78-74-single-original-imah89gwpkmzxgzc.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/p/r/f/buke-bmx-type-11inch-frame-broad-tyres-20-11-avon-20-32-single-original-imah8bh53dvehrfy.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/f/i/v/buke-draco-26t-mtb-26inch-wheel-18-5inch-steel-frame-26-18-5-original-imah8bkyhav3tghv.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/j/8/d/beast-24t-with-front-and-disc-brake-and-complete-accessories-24-original-imah997erhucbkss.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/t/d/j/scout-26t-sea-blue-black-for-ride-26-18-leader-76-2-single-speed-original-imah6j85rhhk4v6u.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/x/k/torfin-26t-mtb-bicycle-without-gear-with-fs-dd-brake-26-18-original-imah7uz6he83kyp5.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/4/k/u/cross-trak-21-dual-disc-suspension-fully-fitted-26-18-5-tungsten-original-imahd2k8hyarh9dx.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/u/f/l/drift-24t-kids-multi-speed-gear-cycle-for-boys-girls-age-9-to-13-original-imah8kbg2hdz2d68.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/x/m/hustle-21-speed-26t-mountain-cycle-26-17-east-coast-73-21-gear-original-imahahj8xtm7r8te.jpeg?q=70',
  'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/y/u/q/legend-24t-bicycle-big-kids-boys-girls-9-to-15-age-7-speed-24-15-original-imahahjcqs38gsag.jpeg?q=70'
];

async function fixDuplicateImages() {
  try {
    // Get all products
    const products = await Product.find({});
    console.log(`Found ${products.length} products`);

    // Track used images to avoid duplicates
    const usedImages = new Set();
    let updatedCount = 0;

    for (const product of products) {
      // If this image is already used by another product, replace it
      if (usedImages.has(product.image)) {
        // Find an unused unique image
        const availableImage = uniqueImages.find(img => !usedImages.has(img));
        
        if (availableImage) {
          await Product.updateOne(
            { _id: product._id },
            { image: availableImage }
          );
          usedImages.add(availableImage);
          console.log(`Updated ${product.name} with new image`);
          updatedCount++;
        }
      } else {
        // Mark this image as used
        usedImages.add(product.image);
      }
    }

    console.log(`Fixed ${updatedCount} duplicate images`);
    mongoose.connection.close();
  } catch (error) {
    console.error('Error fixing duplicate images:', error);
    mongoose.connection.close();
  }
}

fixDuplicateImages(); 