const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const kidsBikes = [
  {
    name: "Xaipro Max 300 Kids Cycle",
    brand: "Xaipro",
    category: "Kids",
    price: 4599,
    originalPrice: 5499,
    discount: 16,
    description: "20T kids cycle ideal for 7-10 years, red colour, premium quality build",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/3/i/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-red-colour-85-original-imah3pwaas5kbgvm.jpeg?q=70",
    rating: 4.3,
    reviews: 128,
    inStock: true,
    features: ["20-inch wheels", "Single speed", "Red color", "Age 7-10 years", "Steel frame"]
  },
  {
    name: "Twinkle CuteGirl 20-inch Cycle",
    brand: "Twinkle",
    category: "Kids",
    price: 3899,
    originalPrice: 4799,
    discount: 19,
    description: "Girls bicycle for age 5 to 10, pink design, comfortable riding",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/8/t/2/twinkle-cutegirl-20-inch-cycle-girls-bicycle-for-age-5-to-10-original-imahc4cupteku5wn.jpeg?q=70",
    rating: 4.1,
    reviews: 95,
    inStock: true,
    features: ["20-inch wheels", "Pink color", "Girls design", "Age 5-10 years", "Lightweight"]
  },
  {
    name: "Rocky Baby Pink 14T Cycle",
    brand: "Nexova",
    category: "Kids",
    price: 2899,
    originalPrice: 3599,
    discount: 19,
    description: "14T baby pink cycle, single speed, perfect for toddlers",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/n/k/c/14t-rocky-baby-pink-14-13-nexova-60-single-speed-original-imahc2xqvyrfe5yp.jpeg?q=70",
    rating: 4.4,
    reviews: 67,
    inStock: true,
    features: ["14-inch wheels", "Baby pink color", "Single speed", "Toddler friendly", "Training wheels"]
  },
  {
    name: "Hector Sky Blue 14T Bicycle",
    brand: "Xaipro",
    category: "Kids",
    price: 3199,
    originalPrice: 3999,
    discount: 20,
    description: "High quality metal rim bicycle, sky blue color, durable build",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/r/s/j/14t-hector-sky-blue-high-quality-metal-rim-bicycle-14-14-xaipro-original-imagtbqhkffa6hd3.jpeg?q=70",
    rating: 4.2,
    reviews: 89,
    inStock: true,
    features: ["14-inch wheels", "Sky blue color", "Metal rim", "High quality", "Durable frame"]
  },
  {
    name: "Zoom Red 16T Bicycle",
    brand: "Xaipro Riders",
    category: "Kids",
    price: 3499,
    originalPrice: 4299,
    discount: 19,
    description: "16T red bicycle, single speed, perfect for 4-6 years",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/r/s/j/16t-zoom-red-bicycle-pr-023-16-14-xaipro-riders-55-single-speed-original-imagzygk65ujh6ht.jpeg?q=70",
    rating: 4.0,
    reviews: 73,
    inStock: true,
    features: ["16-inch wheels", "Red color", "Single speed", "Age 4-6 years", "Sturdy build"]
  },
  {
    name: "Kick Pro Green 14T Cycle",
    brand: "Vesco",
    category: "Kids",
    price: 2699,
    originalPrice: 3399,
    discount: 21,
    description: "Green 14T cycle, single speed, perfect for young riders",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/0/c/w/kick-pro-green-14-9-vesco-23-single-speed-original-imah9tz9mq3j9sdq.jpeg?q=70",
    rating: 4.3,
    reviews: 56,
    inStock: true,
    features: ["14-inch wheels", "Green color", "Single speed", "Young riders", "Safe design"]
  },
  {
    name: "Xaipro Max 300 Sky Blue",
    brand: "Xaipro",
    category: "Kids",
    price: 4599,
    originalPrice: 5499,
    discount: 16,
    description: "20T kids cycle ideal for 7-10 years, sky blue colour",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/d/v/d/20t-xaipro-max-300-kids-cycle-ideal-for-7-10-years-sky-blue-85-original-imah32k7p8rzzvpy.jpeg?q=70",
    rating: 4.2,
    reviews: 112,
    inStock: true,
    features: ["20-inch wheels", "Sky blue color", "Single speed", "Age 7-10 years", "Premium quality"]
  },
  {
    name: "Hulk 20T BMX Double Disc",
    brand: "Hulk",
    category: "Kids",
    price: 5999,
    originalPrice: 6999,
    discount: 14,
    description: "BMX style with double disc brakes, fat tyres, premium quality",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/s/x/hulk-20t-bmx-double-disc-fat-tyres-premium-quality-semi-original-imaha69yfnnc76eg.jpeg?q=70",
    rating: 4.5,
    reviews: 134,
    inStock: true,
    features: ["20-inch wheels", "BMX style", "Double disc brakes", "Fat tyres", "Premium quality"]
  },
  {
    name: "Magnite Carr M Rim Red",
    brand: "Magnite",
    category: "Kids",
    price: 3799,
    originalPrice: 4599,
    discount: 17,
    description: "16T red bicycle for 4 to 6 years kids, carr m rim",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/s/q/g/16t-magnite-carr-m-rim-red-bicycle-for-4-to-6-years-kids-16-14-original-imah2shs8vcpyqqg.jpeg?q=70",
    rating: 4.1,
    reviews: 78,
    inStock: true,
    features: ["16-inch wheels", "Red color", "Carr M rim", "Age 4-6 years", "Sturdy construction"]
  }
];

async function seedKidsBikes() {
  try {
    // Clear existing kids bikes
    await Product.deleteMany({ category: 'Kids' });
    console.log('Cleared existing kids bikes');

    // Insert new kids bikes
    const result = await Product.insertMany(kidsBikes);
    console.log(`Successfully added ${result.length} kids bikes to the database`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding kids bikes:', error);
    mongoose.connection.close();
  }
}

seedKidsBikes(); 