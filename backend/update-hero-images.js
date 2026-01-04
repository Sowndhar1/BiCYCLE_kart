const mongoose = require('mongoose');
const Product = require('./models/Product');

const mongoUri = 'mongodb://localhost:27017/bicycleKart';

// Updated Hero Cycles products with new images and better categorization
const updatedHeroProducts = [
  {
    name: 'Hero Cycles F11 Mountain Bike',
    image: 'https://www.herocycles.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-cycles-master/default/dw27b4d07c/Products/F11/BCF1120BLBK001/medium.png?sh=160&sfrm=png',
    price: 8999,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.8,
    numReviews: 15,
    description: 'The F11 is designed for mountain enthusiasts who demand performance and reliability. With its sturdy frame and responsive handling, it\'s perfect for tackling challenging terrains.',
    countInStock: 10,
    specifications: {
      frameSize: '48 cms (19 inches)',
      frameMaterial: 'Aluminum Alloy',
      brakeSystem: 'Disc Brake',
      gearSpeed: '21 Speed',
      suspension: 'Front Suspension',
      tyreSize: '26T*2.10',
      weight: '14.2 KG'
    }
  },
  {
    name: 'Hero Cycles NEXT Black Edition',
    image: 'https://www.herocycles.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-cycles-master/default/dw54e9a6e9/Products/Next/Black/black-medium.png?sh=160&sfrm=png',
    price: 6675,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.7,
    numReviews: 12,
    description: 'Meet the Next Black Edition, where classic steel meets modern adventure. Built tough with single-speed simplicity and reliable V brakes, perfect for the next-gen rider.',
    countInStock: 15,
    specifications: {
      frameSize: '45 cms (17.51 inches)',
      frameMaterial: 'Hardtail Steel',
      brakeSystem: 'V-Brake',
      gearSpeed: 'Single Speed',
      suspension: 'Rigid',
      tyreSize: '26T*2.40',
      weight: '15.19 KG'
    }
  },
  {
    name: 'Hero Cycles NEXT Grey Blue',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-cycles-master/default/dw1e93ef46/Swatches/grey-blue.png',
    price: 6675,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.6,
    numReviews: 8,
    description: 'The Next in elegant Grey Blue finish. Lightweight yet sturdy, designed for agile handling and maximum fun. Perfect for city trails and weekend adventures.',
    countInStock: 12,
    specifications: {
      frameSize: '45 cms (17.51 inches)',
      frameMaterial: 'Hardtail Steel',
      brakeSystem: 'V-Brake',
      gearSpeed: 'Single Speed',
      suspension: 'Rigid',
      tyreSize: '26T*2.40',
      weight: '15.19 KG'
    }
  },
  {
    name: 'Hero Cycles RIOT Red',
    image: 'https://www.herocycles.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-cycles-master/default/dw787b7578/Products/Riot/Red/red-medium.png?sh=160&sfrm=png',
    price: 12499,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.9,
    numReviews: 18,
    description: 'The Riot Red is built for adventure seekers who demand performance. With its rugged construction and advanced features, it can handle the toughest terrains.',
    countInStock: 6,
    specifications: {
      frameSize: '50 cms (20 inches)',
      frameMaterial: 'Carbon Steel',
      brakeSystem: 'Double Disc',
      gearSpeed: '24 Speed',
      suspension: 'Double Suspension',
      tyreSize: '27.5T*2.25',
      weight: '16.2 KG'
    }
  },
  {
    name: 'Hero Sprint City Cruiser',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw6229f064/Homepage/OurBrands/size-2.jpg',
    price: 15999,
    brand: 'Hero Sprint',
    category: 'City',
    rating: 4.6,
    numReviews: 14,
    description: 'Inspired by the ones who seek to do more, always. The Hero Sprint City Cruiser combines style with functionality. Perfect for urban commuting.',
    countInStock: 10,
    specifications: {
      frameSize: '46 cms (18 inches)',
      frameMaterial: 'Aluminum',
      brakeSystem: 'V-Brake',
      gearSpeed: '7 Speed',
      suspension: 'Front Suspension',
      tyreSize: '26T*1.95',
      weight: '14.8 KG'
    }
  },
  {
    name: 'Miss India Ladies Special',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 7999,
    brand: 'Miss India',
    category: 'Women',
    rating: 4.5,
    numReviews: 11,
    description: 'The perfect companion for all the lovely women out there. Designed specifically for women with an easy step-through frame and elegant styling.',
    countInStock: 15,
    specifications: {
      frameSize: '42 cms (16.5 inches)',
      frameMaterial: 'Steel',
      brakeSystem: 'V-Brake',
      gearSpeed: '6 Speed',
      suspension: 'Rigid',
      tyreSize: '24T*1.75',
      weight: '13.2 KG'
    }
  },
  {
    name: 'Hero LE Limited Edition',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw0e41ce71/Homepage/OurBrands/size-1.jpg',
    price: 18999,
    brand: 'Hero LE',
    category: 'Classics',
    rating: 4.9,
    numReviews: 22,
    description: 'Inspired by the ones who seek adrenaline and performance. The Limited Edition model features premium components and exceptional handling.',
    countInStock: 4,
    specifications: {
      frameSize: '52 cms (20.5 inches)',
      frameMaterial: 'Carbon Fiber',
      brakeSystem: 'Hydraulic Disc',
      gearSpeed: '18 Speed',
      suspension: 'Rigid',
      tyreSize: '28T*1.25',
      weight: '11.8 KG'
    }
  },
  {
    name: 'Hero Kids Adventure Bike',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 4999,
    brand: 'Hero Cycles',
    category: 'Kids',
    rating: 4.7,
    numReviews: 9,
    description: 'Safe, stylish, and fun—the right way to start your kids\' cycling adventure! Designed with safety features and colorful styling.',
    countInStock: 20,
    specifications: {
      frameSize: '32 cms (12.5 inches)',
      frameMaterial: 'Steel',
      brakeSystem: 'Coaster Brake',
      gearSpeed: 'Single Speed',
      suspension: 'Rigid',
      tyreSize: '16T*2.00',
      weight: '8.5 KG'
    }
  }
];

async function updateHeroImages() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');
    
    // Insert updated Hero Cycles products
    const insertedProducts = await Product.insertMany(updatedHeroProducts);
    console.log(`✅ Successfully added ${insertedProducts.length} Hero Cycles products`);
    
    // Display the products by category
    console.log('\n📋 Products by Category:');
    
    const categories = ['Mountain', 'City', 'Women', 'Classics', 'Kids'];
    categories.forEach(category => {
      const categoryProducts = insertedProducts.filter(p => p.category === category);
      if (categoryProducts.length > 0) {
        console.log(`\n🚴 ${category.toUpperCase()} (${categoryProducts.length} products):`);
        categoryProducts.forEach(product => {
          console.log(`   • ${product.name} - ₹${product.price.toLocaleString()}`);
        });
      }
    });
    
    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  } catch (err) {
    console.error('❌ Error:', err);
  }
}

updateHeroImages(); 