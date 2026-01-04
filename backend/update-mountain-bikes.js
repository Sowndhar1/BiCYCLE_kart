const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const mountainBikes = [
  {
    name: "Leader Invincible Pro 21 Speed",
    brand: "Leader",
    category: "Mountain",
    price: 15999,
    originalPrice: 19999,
    discount: 20,
    description: "21-speed hardtail mountain bike with 26-inch wheels, perfect for trails",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/w/q/invincible-pro-21-speed-hardtail-26-t-mountain-21-gear-green-26-original-imah9w8e24cahwug.jpeg?q=70",
    rating: 4.4,
    reviews: 223,
    inStock: true,
    features: ["26-inch wheels", "21 gears", "Hardtail design", "Green color", "Trail ready"]
  },
  {
    name: "Leader Beast 24T",
    brand: "Leader",
    category: "Mountain",
    price: 12999,
    originalPrice: 15999,
    discount: 19,
    description: "24T mountain bike with front and disc brakes, complete accessories included",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/j/8/d/beast-24t-with-front-and-disc-brake-and-complete-accessories-24-original-imah997erhucbkss.jpeg?q=70",
    rating: 4.3,
    reviews: 167,
    inStock: true,
    features: ["24-inch wheels", "Disc brakes", "Complete accessories", "Mountain bike", "Durable build"]
  },
  {
    name: "Leader Scout 26T",
    brand: "Leader",
    category: "Mountain",
    price: 8999,
    originalPrice: 11999,
    discount: 25,
    description: "Sea blue and black mountain bike for adventure riding",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/t/d/j/scout-26t-sea-blue-black-for-ride-26-18-leader-76-2-single-speed-original-imah6j85rhhk4v6u.jpeg?q=70",
    rating: 4.2,
    reviews: 145,
    inStock: true,
    features: ["26-inch wheels", "Sea blue color", "Single speed", "Adventure ready", "Steel frame"]
  },
  {
    name: "Leader Torfin 26T MTB",
    brand: "Leader",
    category: "Mountain",
    price: 10999,
    originalPrice: 13999,
    discount: 21,
    description: "26T mountain bike without gear with FS DD brake system",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/x/k/torfin-26t-mtb-bicycle-without-gear-with-fs-dd-brake-26-18-original-imah7uz6he83kyp5.jpeg?q=70",
    rating: 4.1,
    reviews: 98,
    inStock: true,
    features: ["26-inch wheels", "FS DD brakes", "Single speed", "Mountain bike", "Reliable build"]
  },
  {
    name: "Leader Cross Trak 21",
    brand: "Leader",
    category: "Mountain",
    price: 18999,
    originalPrice: 23999,
    discount: 21,
    description: "Dual disc suspension mountain bike, fully fitted with tungsten finish",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/4/k/u/cross-trak-21-dual-disc-suspension-fully-fitted-26-18-5-tungsten-original-imahd2k8hyarh9dx.jpeg?q=70",
    rating: 4.6,
    reviews: 234,
    inStock: true,
    features: ["26-inch wheels", "Dual disc brakes", "Suspension", "Tungsten finish", "Premium build"]
  },
  {
    name: "Leader Drift 24T Kids",
    brand: "Leader",
    category: "Kids",
    price: 6999,
    originalPrice: 8999,
    discount: 22,
    description: "Multi-speed gear cycle for boys and girls age 9 to 13",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/u/f/l/drift-24t-kids-multi-speed-gear-cycle-for-boys-girls-age-9-to-13-original-imah8kbg2hdz2d68.jpeg?q=70",
    rating: 4.4,
    reviews: 156,
    inStock: true,
    features: ["24-inch wheels", "Multi-speed", "Kids bike", "Age 9-13", "Safe design"]
  },
  {
    name: "East Coast Hustle 21 Speed",
    brand: "East Coast",
    category: "Mountain",
    price: 16999,
    originalPrice: 20999,
    discount: 19,
    description: "21-speed 26T mountain cycle with advanced gear system",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/x/m/hustle-21-speed-26t-mountain-cycle-26-17-east-coast-73-21-gear-original-imahahj8xtm7r8te.jpeg?q=70",
    rating: 4.5,
    reviews: 189,
    inStock: true,
    features: ["26-inch wheels", "21 gears", "Mountain bike", "Advanced system", "Professional grade"]
  },
  {
    name: "East Coast Legend 24T",
    brand: "East Coast",
    category: "Kids",
    price: 7999,
    originalPrice: 9999,
    discount: 20,
    description: "Big kids bicycle for boys and girls 9 to 15 age, 7-speed",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/y/u/q/legend-24t-bicycle-big-kids-boys-girls-9-to-15-age-7-speed-24-15-original-imahahjcqs38gsag.jpeg?q=70",
    rating: 4.3,
    reviews: 134,
    inStock: true,
    features: ["24-inch wheels", "7-speed", "Big kids", "Age 9-15", "Durable build"]
  }
];

async function seedMountainBikes() {
  try {
    // Insert new mountain bikes (don't clear existing ones to avoid conflicts)
    const result = await Product.insertMany(mountainBikes);
    console.log(`Successfully added ${result.length} mountain bikes to the database`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding mountain bikes:', error);
    mongoose.connection.close();
  }
}

seedMountainBikes(); 