const mongoose = require('mongoose');
const Product = require('./models/Product');

const mongoUri = 'mongodb://localhost:27017/bicycleKart';

// Hero Cycles products based on the website data
const heroProducts = [
  {
    name: 'Hero Cycles NEXT MTB Bicycle',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 6675,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.8,
    numReviews: 15,
    description: 'Meet the Next, where classic steel meets modern adventure. Built tough with a single-speed simplicity and reliable V brakes, it\'s your go-to for tackling trails with confidence. Lightweight yet sturdy, it\'s designed for agile handling and maximum fun. Perfect for the next-gen rider craving performance on a budget.',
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
    name: 'Hero Cycles SLINGSHOT Mountain Bike',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw22be776a/Homepage/OurBrands/size-3.jpg',
    price: 8999,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.7,
    numReviews: 12,
    description: 'The Slingshot is designed for speed and agility. With its lightweight frame and responsive handling, it\'s perfect for both city streets and mountain trails. Features advanced braking system and smooth gear shifting for an exceptional riding experience.',
    countInStock: 8,
    specifications: {
      frameSize: '48 cms (19 inches)',
      frameMaterial: 'Aluminum Alloy',
      brakeSystem: 'Disc Brake',
      gearSpeed: '21 Speed',
      suspension: 'Front Suspension',
      tyreSize: '26T*2.10',
      weight: '13.5 KG'
    }
  },
  {
    name: 'Hero Cycles RIOT Adventure Bike',
    image: 'https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw0e41ce71/Homepage/OurBrands/size-1.jpg',
    price: 12499,
    brand: 'Hero Cycles',
    category: 'Mountain',
    rating: 4.9,
    numReviews: 18,
    description: 'The Riot is built for adventure seekers who demand performance. With its rugged construction and advanced features, it can handle the toughest terrains. Perfect for off-road enthusiasts and adrenaline junkies.',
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
    category: 'Hybrid',
    rating: 4.6,
    numReviews: 14,
    description: 'Inspired by the ones who seek to do more, always. The Hero Sprint City Cruiser combines style with functionality. Perfect for urban commuting with its comfortable design and reliable performance.',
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
    category: 'Hybrid',
    rating: 4.5,
    numReviews: 11,
    description: 'The perfect companion for all the lovely women out there. Designed specifically for women with an easy step-through frame, comfortable seating, and elegant styling. #SheRulesTheRoads',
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
    category: 'Road',
    rating: 4.9,
    numReviews: 22,
    description: 'Inspired by the ones who seek adrenaline and performance. The Limited Edition model features premium components, lightweight construction, and exceptional handling for serious cyclists.',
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
  }
];

async function updateHeroProducts() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');
    
    // Insert new Hero Cycles products
    const insertedProducts = await Product.insertMany(heroProducts);
    console.log(`✅ Successfully added ${insertedProducts.length} Hero Cycles products`);
    
    // Display the products
    console.log('\n📋 Added Products:');
    insertedProducts.forEach((product, index) => {
      console.log(`\n${index + 1}. ${product.name}`);
      console.log(`   Brand: ${product.brand}`);
      console.log(`   Category: ${product.category}`);
      console.log(`   Price: ₹${product.price.toLocaleString()}`);
      console.log(`   Stock: ${product.countInStock}`);
    });
    
    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  } catch (err) {
    console.error('❌ Error:', err);
  }
}

updateHeroProducts(); 