const mongoose = require('mongoose');
const Product = require('./models/Product');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/bicycleKart')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Sample products data
const products = [
  // Hero Lectro E-Cycles
  {
    name: 'Hero Lectro C8 Electric Cycle',
    brand: 'Hero Lectro',
    category: 'E-Cycles',
    subcategory: 'Electric City',
    price: 45000,
    originalPrice: 52000,
    discount: 13,
    mainImage: 'https://www.herolectro.com/on/demandware.static/-/Sites-heroLectro-Library/default/dw5a674204/YourmodeYourstyle/Pedalec_1920pxX1134px-copy-min.jpg',
    images: [
      'https://www.herolectro.com/on/demandware.static/-/Sites-heroLectro-Library/default/dw5a674204/YourmodeYourstyle/Pedalec_1920pxX1134px-copy-min.jpg',
      'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70'
    ],
    description: 'Experience the future of cycling with Hero Lectro C8. This electric cycle features a powerful motor, long-range battery, and smart features for modern commuting.',
    shortDescription: 'Smart electric cycle for urban commuting',
    specifications: {
      frameSize: '18 inches',
      wheelSize: '26 inches',
      gearSystem: '7-Speed Shimano',
      brakeType: 'Disc Brakes',
      frameMaterial: 'Aluminum Alloy',
      color: 'Matte Black',
      weight: '25 kg',
      maxLoad: '120 kg',
      batteryCapacity: '36V 10.4Ah',
      motorPower: '250W',
      range: '60-80 km',
      chargingTime: '4-6 hours'
    },
    features: [
      'Smart LED Display',
      'Pedal Assist Mode',
      'Throttle Mode',
      'USB Charging Port',
      'Anti-theft Alarm',
      'LED Headlight & Taillight'
    ],
    countInStock: 15,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.5,
    numReviews: 28,
    usageType: 'Commuting',
    tags: ['electric', 'hero lectro', 'city', 'commuting', 'smart'],
    warranty: '2 Years',
    returnPolicy: '7 Days Return Policy'
  },
  {
    name: 'Hero Lectro F6i Electric Cycle',
    brand: 'Hero Lectro',
    category: 'E-Cycles',
    subcategory: 'Electric Folding',
    price: 55000,
    originalPrice: 65000,
    discount: 15,
    mainImage: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
    images: [
      'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70'
    ],
    description: 'Compact and foldable electric cycle perfect for urban living. Easy to store and transport with powerful performance.',
    shortDescription: 'Foldable electric cycle for space-saving',
    specifications: {
      frameSize: '16 inches',
      wheelSize: '20 inches',
      gearSystem: '6-Speed Shimano',
      brakeType: 'V-Brakes',
      frameMaterial: 'Steel',
      color: 'Blue',
      weight: '22 kg',
      maxLoad: '100 kg',
      batteryCapacity: '36V 8.7Ah',
      motorPower: '250W',
      range: '45-60 km',
      chargingTime: '4-5 hours'
    },
    features: [
      'Foldable Design',
      'Quick Release Wheels',
      'LED Display',
      'Pedal Assist',
      'Portable Battery',
      'Lightweight Frame'
    ],
    countInStock: 8,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    rating: 4.3,
    numReviews: 15,
    usageType: 'Commuting',
    tags: ['electric', 'folding', 'compact', 'urban'],
    warranty: '2 Years',
    returnPolicy: '7 Days Return Policy'
  },

  // Hero Cycles
  {
    name: 'Hero Sprint Pro Mountain Bike',
    brand: 'Hero Cycles',
    category: 'Mountain',
    subcategory: 'Hardtail',
    price: 25000,
    originalPrice: 28000,
    discount: 11,
    mainImage: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Professional mountain bike designed for off-road adventures. Features advanced suspension and durable components.',
    shortDescription: 'Professional mountain bike for adventures',
    specifications: {
      frameSize: '19 inches',
      wheelSize: '27.5 inches',
      gearSystem: '21-Speed Shimano',
      brakeType: 'Hydraulic Disc',
      frameMaterial: 'Aluminum Alloy',
      color: 'Matte Green',
      weight: '14 kg',
      maxLoad: '120 kg'
    },
    features: [
      'Front Suspension',
      'Disc Brakes',
      'Shimano Gears',
      'Alloy Rims',
      'Quick Release',
      'Mud Guards'
    ],
    countInStock: 25,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.7,
    numReviews: 42,
    usageType: 'Sports',
    tags: ['mountain', 'hero', 'sports', 'adventure'],
    warranty: '3 Years',
    returnPolicy: '15 Days Return Policy'
  },
  {
    name: 'Hero City Rider Urban Cycle',
    brand: 'Hero Cycles',
    category: 'City',
    subcategory: 'Urban',
    price: 12000,
    originalPrice: 15000,
    discount: 20,
    mainImage: 'https://tse1.mm.bing.net/th/id/OIP.8ygb9w1ji0dki9s5hE3CmwHaE8?pid=Api&P=0&h=180',
    images: [
      'https://tse1.mm.bing.net/th/id/OIP.8ygb9w1ji0dki9s5hE3CmwHaE8?pid=Api&P=0&h=180'
    ],
    description: 'Perfect urban cycle for daily commuting. Comfortable riding position and practical features for city life.',
    shortDescription: 'Comfortable urban cycle for daily use',
    specifications: {
      frameSize: '18 inches',
      wheelSize: '26 inches',
      gearSystem: '6-Speed Shimano',
      brakeType: 'V-Brakes',
      frameMaterial: 'Steel',
      color: 'Silver',
      weight: '16 kg',
      maxLoad: '100 kg'
    },
    features: [
      'Upright Riding Position',
      'Comfortable Saddle',
      'Mud Guards',
      'Carrier',
      'Bell',
      'Reflectors'
    ],
    countInStock: 30,
    isAvailable: true,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.4,
    numReviews: 35,
    usageType: 'Commuting',
    tags: ['city', 'urban', 'commuting', 'comfortable'],
    warranty: '2 Years',
    returnPolicy: '10 Days Return Policy'
  },

  // Firefox Bikes
  {
    name: 'Firefox Charger 29T Mountain Bike',
    brand: 'Firefox',
    category: 'Mountain',
    subcategory: 'Hardtail',
    price: 35000,
    originalPrice: 40000,
    discount: 12,
    mainImage: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70',
    images: [
      'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70'
    ],
    description: 'Premium mountain bike with 29-inch wheels for superior performance on rough terrains. Built for serious riders.',
    shortDescription: 'Premium 29T mountain bike',
    specifications: {
      frameSize: '20 inches',
      wheelSize: '29 inches',
      gearSystem: '27-Speed Shimano',
      brakeType: 'Hydraulic Disc',
      frameMaterial: 'Aluminum Alloy',
      color: 'Matte Black',
      weight: '13 kg',
      maxLoad: '120 kg'
    },
    features: [
      '29-inch Wheels',
      'Front Suspension',
      'Hydraulic Disc Brakes',
      'Shimano Deore Groupset',
      'Tubeless Ready',
      'Quick Release'
    ],
    countInStock: 12,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    rating: 4.8,
    numReviews: 18,
    usageType: 'Sports',
    tags: ['firefox', 'mountain', '29t', 'premium'],
    warranty: '3 Years',
    returnPolicy: '15 Days Return Policy'
  },

  // Avon Cycles
  {
    name: 'Avon Mars Semi-Fat Tire Mountain Bike',
    brand: 'Avon',
    category: 'Mountain',
    subcategory: 'Fat Tire',
    price: 28000,
    originalPrice: 32000,
    discount: 12,
    mainImage: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70',
    images: [
      'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70'
    ],
    description: 'Semi-fat tire mountain bike perfect for various terrains. Excellent grip and stability for adventurous rides.',
    shortDescription: 'Semi-fat tire bike for all terrains',
    specifications: {
      frameSize: '18 inches',
      wheelSize: '24 inches',
      gearSystem: '18-Speed Shimano',
      brakeType: 'V-Brakes',
      frameMaterial: 'Steel',
      color: 'Red',
      weight: '18 kg',
      maxLoad: '120 kg'
    },
    features: [
      'Semi-Fat Tires',
      'Steel Frame',
      'Shimano Gears',
      'V-Brakes',
      'Mud Guards',
      'Carrier'
    ],
    countInStock: 20,
    isAvailable: true,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.6,
    numReviews: 31,
    usageType: 'Adventure',
    tags: ['avon', 'fat tire', 'mountain', 'adventure'],
    warranty: '2 Years',
    returnPolicy: '10 Days Return Policy'
  },

  // Kids Bikes
  {
    name: 'Hero Kids XA Pro Max 300',
    brand: 'Hero Cycles',
    category: 'Kids',
    subcategory: 'Boys',
    price: 8500,
    originalPrice: 10000,
    discount: 15,
    mainImage: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70',
    images: [
      'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70'
    ],
    description: 'Safe and fun kids bicycle designed for children aged 7-10 years. Features training wheels and safety features.',
    shortDescription: 'Safe kids bike for 7-10 years',
    specifications: {
      frameSize: '12 inches',
      wheelSize: '20 inches',
      gearSystem: 'Single Speed',
      brakeType: 'Coaster Brake',
      frameMaterial: 'Steel',
      color: 'Red',
      weight: '12 kg',
      maxLoad: '50 kg',
      ageGroup: '7-10 years'
    },
    features: [
      'Training Wheels',
      'Safety Reflectors',
      'Coaster Brake',
      'Adjustable Seat',
      'Bell',
      'Mud Guards'
    ],
    countInStock: 40,
    isAvailable: true,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.5,
    numReviews: 55,
    usageType: 'Kids',
    ageGroup: '7-10 years',
    tags: ['kids', 'hero', 'safe', 'training wheels'],
    warranty: '1 Year',
    returnPolicy: '7 Days Return Policy'
  },

  // Accessories
  {
    name: 'BicycleKart Premium Helmet',
    brand: 'BicycleKart',
    category: 'Accessories',
    subcategory: 'Safety',
    price: 2500,
    originalPrice: 3000,
    discount: 17,
    mainImage: 'https://tse1.mm.bing.net/th/id/OIP.5PyOsVByW3poG45K_ktVTAHaFU?pid=Api&P=0&h=180',
    images: [
      'https://tse1.mm.bing.net/th/id/OIP.5PyOsVByW3poG45K_ktVTAHaFU?pid=Api&P=0&h=180'
    ],
    description: 'Premium safety helmet with advanced ventilation and comfortable fit. Essential for every cyclist.',
    shortDescription: 'Premium safety helmet for cyclists',
    specifications: {
      color: 'Black/Red',
      weight: '350g',
      maxLoad: 'N/A',
      frameMaterial: 'Polycarbonate',
      frameSize: 'Universal (54-61cm)'
    },
    features: [
      'Advanced Ventilation',
      'Adjustable Fit',
      'Lightweight Design',
      'Safety Certified',
      'Multiple Colors',
      'Quick Release'
    ],
    countInStock: 100,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    rating: 4.7,
    numReviews: 89,
    usageType: 'Professional',
    tags: ['helmet', 'safety', 'premium', 'ventilation'],
    warranty: '1 Year',
    returnPolicy: '7 Days Return Policy'
  },
  {
    name: 'BicycleKart LED Bike Lights Set',
    brand: 'BicycleKart',
    category: 'Accessories',
    subcategory: 'Lighting',
    price: 1200,
    originalPrice: 1500,
    discount: 20,
    mainImage: 'https://tse1.mm.bing.net/th/id/OIP.5PyOsVByW3poG45K_ktVTAHaFU?pid=Api&P=0&h=180',
    images: [
      'https://tse1.mm.bing.net/th/id/OIP.5PyOsVByW3poG45K_ktVTAHaFU?pid=Api&P=0&h=180'
    ],
    description: 'Bright LED lights set for front and rear visibility. USB rechargeable with multiple modes.',
    shortDescription: 'USB rechargeable LED lights',
    specifications: {
      color: 'Black',
      weight: '200g',
      maxLoad: 'N/A',
      frameMaterial: 'Aluminum',
      frameSize: 'Universal'
    },
    features: [
      'USB Rechargeable',
      'Multiple Modes',
      'Water Resistant',
      'Easy Installation',
      'Long Battery Life',
      'Bright LED'
    ],
    countInStock: 75,
    isAvailable: true,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    rating: 4.3,
    numReviews: 42,
    usageType: 'Professional',
    tags: ['lights', 'led', 'usb', 'visibility'],
    warranty: '6 Months',
    returnPolicy: '7 Days Return Policy'
  }
];

// Function to seed products
async function seedProducts() {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');

    // Insert new products
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ Successfully seeded ${insertedProducts.length} products`);

    // Display some stats
    const brands = await Product.distinct('brand');
    const categories = await Product.distinct('category');
    
    console.log('\n📊 Database Statistics:');
    console.log(`Brands: ${brands.join(', ')}`);
    console.log(`Categories: ${categories.join(', ')}`);
    
    const totalProducts = await Product.countDocuments();
    const featuredProducts = await Product.countDocuments({ isFeatured: true });
    const newArrivals = await Product.countDocuments({ isNewArrival: true });
    const bestSellers = await Product.countDocuments({ isBestSeller: true });
    
    console.log(`Total Products: ${totalProducts}`);
    console.log(`Featured Products: ${featuredProducts}`);
    console.log(`New Arrivals: ${newArrivals}`);
    console.log(`Best Sellers: ${bestSellers}`);

    console.log('\n🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
}

// Run the seeder
seedProducts(); 