const mongoose = require('mongoose');
const Product = require('./models/Product');

const mongoUri = 'mongodb://localhost:27017/bicycleKart';

// Multi-brand products for BicycleKart marketplace
const bicycleKartProducts = [
  // Hero Lectro E-Cycles
  {
    name: 'Hero Lectro H5 E-Cycle',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 45999,
    brand: 'Hero Lectro',
    category: 'E-Cycles',
    rating: 4.8,
    numReviews: 25,
    description: 'My hero lectro is quite versatile. Part of my daily exercise and weekend outings. Features 4 riding modes: Pedelec, Throttle, Cruise, and Pedal.',
    countInStock: 8,
    specifications: {
      batteryRange: '60-80 KMs',
      maxSpeed: '25 km/hr',
      ridingModes: '4 Modes (Pedelec, Throttle, Cruise, Pedal)',
      batteryType: 'Lithium-ion',
      chargingTime: '4-6 hours',
      weight: '22 KG'
    }
  },
  {
    name: 'Hero Lectro H3+ E-Cycle',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw0e41ce71/Homepage/OurBrands/size-1.jpg',
    price: 38999,
    brand: 'Hero Lectro',
    category: 'E-Cycles',
    rating: 4.7,
    numReviews: 18,
    description: 'Life with my hero lectro is convenient and environment friendly. Perfect for daily commuting with battery-assisted pedaling.',
    countInStock: 12,
    specifications: {
      batteryRange: '50-70 KMs',
      maxSpeed: '25 km/hr',
      ridingModes: '4 Modes (Pedelec, Throttle, Cruise, Pedal)',
      batteryType: 'Lithium-ion',
      chargingTime: '4-6 hours',
      weight: '20 KG'
    }
  },
  // Hero Cycles Mountain Bikes
  {
    name: 'Hero Cycles F11 Mountain Bike',
    image: 'https://www.herocycles.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-cycles-master/default/dw27b4d07c/Products/F11/BCF1120BLBK001/medium.png?sh=160&sfrm=png',
    price: 8999,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.8,
    numReviews: 15,
    description: 'The F11 is designed for mountain enthusiasts who demand performance and reliability.',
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
    description: 'Meet the Next Black Edition, where classic steel meets modern adventure.',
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
  // Firefox Bikes
  {
    name: 'Firefox Bad Attitude 8S',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw6229f064/Homepage/OurBrands/size-2.jpg',
    price: 15999,
    brand: 'Firefox',
    category: 'Mountain',
    rating: 4.6,
    numReviews: 20,
    description: 'The Bad Attitude 8S is built for serious mountain biking with premium components and aggressive styling.',
    countInStock: 6,
    specifications: {
      frameSize: '50 cms (20 inches)',
      frameMaterial: 'Aluminum',
      brakeSystem: 'Hydraulic Disc',
      gearSpeed: '24 Speed',
      suspension: 'Front Suspension',
      tyreSize: '27.5T*2.25',
      weight: '13.8 KG'
    }
  },
  {
    name: 'Firefox Target 7.1',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 12999,
    brand: 'Firefox',
    category: 'City',
    rating: 4.5,
    numReviews: 16,
    description: 'Perfect for city commuting with its lightweight frame and comfortable riding position.',
    countInStock: 8,
    specifications: {
      frameSize: '46 cms (18 inches)',
      frameMaterial: 'Aluminum',
      brakeSystem: 'V-Brake',
      gearSpeed: '21 Speed',
      suspension: 'Rigid',
      tyreSize: '26T*1.95',
      weight: '12.5 KG'
    }
  },
  // Atlas Cycles
  {
    name: 'Atlas Gold Line MTB',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw0e41ce71/Homepage/OurBrands/size-1.jpg',
    price: 7999,
    brand: 'Atlas',
    category: 'Mountain',
    rating: 4.4,
    numReviews: 14,
    description: 'The Gold Line MTB offers excellent value with reliable performance for everyday riding.',
    countInStock: 12,
    specifications: {
      frameSize: '48 cms (19 inches)',
      frameMaterial: 'Steel',
      brakeSystem: 'V-Brake',
      gearSpeed: '18 Speed',
      suspension: 'Front Suspension',
      tyreSize: '26T*2.10',
      weight: '16.2 KG'
    }
  },
  {
    name: 'Atlas City Rider',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw6229f064/Homepage/OurBrands/size-2.jpg',
    price: 5999,
    brand: 'Atlas',
    category: 'City',
    rating: 4.3,
    numReviews: 11,
    description: 'A comfortable city bike perfect for daily commuting and weekend rides.',
    countInStock: 15,
    specifications: {
      frameSize: '44 cms (17 inches)',
      frameMaterial: 'Steel',
      brakeSystem: 'V-Brake',
      gearSpeed: '6 Speed',
      suspension: 'Rigid',
      tyreSize: '26T*1.75',
      weight: '15.8 KG'
    }
  },
  // Avon Cycles
  {
    name: 'Avon GenX MTB',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 8999,
    brand: 'Avon',
    category: 'Mountain',
    rating: 4.5,
    numReviews: 13,
    description: 'The GenX MTB is designed for adventure seekers with its rugged construction and reliable performance.',
    countInStock: 9,
    specifications: {
      frameSize: '47 cms (18.5 inches)',
      frameMaterial: 'Aluminum',
      brakeSystem: 'Disc Brake',
      gearSpeed: '21 Speed',
      suspension: 'Front Suspension',
      tyreSize: '26T*2.10',
      weight: '14.5 KG'
    }
  },
  // Accessories
  {
    name: 'Hero Lectro Accessories Pack',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw0e41ce71/Homepage/OurBrands/size-1.jpg',
    price: 2999,
    brand: 'Hero Lectro',
    category: 'Accessories',
    rating: 4.5,
    numReviews: 8,
    description: 'Complete accessories pack including helmet, lights, lock, and maintenance kit for your e-cycle.',
    countInStock: 25,
    specifications: {
      includes: 'Helmet, LED Lights, Lock, Maintenance Kit',
      compatibility: 'All Hero Lectro Models',
      warranty: '1 Year',
      material: 'Premium Quality',
      weight: '2.5 KG'
    }
  },
  {
    name: 'Firefox Cycling Gear Set',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw6229f064/Homepage/OurBrands/size-2.jpg',
    price: 2499,
    brand: 'Firefox',
    category: 'Accessories',
    rating: 4.4,
    numReviews: 12,
    description: 'Professional cycling gear including jersey, shorts, gloves, and water bottle.',
    countInStock: 20,
    specifications: {
      includes: 'Cycling Jersey, Shorts, Gloves, Water Bottle',
      compatibility: 'Universal Fit',
      warranty: '6 Months',
      material: 'Moisture Wicking',
      weight: '1.2 KG'
    }
  }
];

async function updateBicycleKart() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');
    
    // Insert multi-brand products
    const insertedProducts = await Product.insertMany(bicycleKartProducts);
    console.log(`✅ Successfully added ${insertedProducts.length} products from multiple brands`);
    
    // Display the products by brand
    console.log('\n📋 Products by Brand:');
    
    const brands = ['Hero Lectro', 'Hero Cycles', 'Firefox', 'Atlas', 'Avon'];
    brands.forEach(brand => {
      const brandProducts = insertedProducts.filter(p => p.brand === brand);
      if (brandProducts.length > 0) {
        console.log(`\n🚴 ${brand.toUpperCase()} (${brandProducts.length} products):`);
        brandProducts.forEach(product => {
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

updateBicycleKart(); 