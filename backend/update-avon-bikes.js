const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const avonBikes = [
  {
    name: "Avon Mars Semi Fat Tire 24T",
    brand: "Avon",
    category: "Mountain",
    price: 8999,
    originalPrice: 11999,
    discount: 25,
    description: "24T semi fat tire bicycle with IBC steel frame, perfect for adventure riding",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/e/f/j/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-66-04-single-original-imah89gx4yepr6xz.jpeg?q=70",
    rating: 4.3,
    reviews: 156,
    inStock: true,
    features: ["24-inch wheels", "Semi fat tires", "IBC steel frame", "Single speed", "Adventure ready"]
  },
  {
    name: "Avon Buke Thrust MTB",
    brand: "Avon",
    category: "Mountain",
    price: 12999,
    originalPrice: 15999,
    discount: 19,
    description: "Hybrid city bike with 17.5 inch frame, perfect for urban and trail riding",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/l/z/t/buke-thrust-mtb-bicycle-17-5-frame-hybrid-city-bike-26-17-5-avon-original-imah8ag8euuvhpv8.jpeg?q=70",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    features: ["26-inch wheels", "17.5 inch frame", "Hybrid design", "City and trail ready", "Steel frame"]
  },
  {
    name: "Avon Buke Draco MTB",
    brand: "Avon",
    category: "Mountain",
    price: 14999,
    originalPrice: 18999,
    discount: 21,
    description: "18.5 inch steel frame mountain bike with premium build quality",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/a/0/s/buke-draco-mtb-18-5inch-steel-frame-26-18-5-avon-24-13-single-original-imah8bhf9yyrvtzx.jpeg?q=70",
    rating: 4.4,
    reviews: 189,
    inStock: true,
    features: ["26-inch wheels", "18.5 inch frame", "Steel construction", "Premium quality", "Trail ready"]
  },
  {
    name: "Avon Buke Volt MTB",
    brand: "Avon",
    category: "Mountain",
    price: 17999,
    originalPrice: 21999,
    discount: 18,
    description: "21-speed mountain bike with 17.5 inch steel frame, advanced features",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/c/u/buke-volt-mtb-17-5-inch-steel-frame-26-17-5-avon-28-5-21-gear-original-imah89gwvjqpqtew.jpeg?q=70",
    rating: 4.6,
    reviews: 267,
    inStock: true,
    features: ["26-inch wheels", "21 gears", "17.5 inch frame", "Advanced features", "Professional grade"]
  },
  {
    name: "Avon Buke Warrior 27.5T",
    brand: "Avon",
    category: "Mountain",
    price: 19999,
    originalPrice: 24999,
    discount: 20,
    description: "27.5T hybrid mountain bike with rigid front and rear suspension",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/c/v/7/buke-warrior-27-5t-mtb-hybrid-steel-frame-fork-rigid-front-rear-original-imah89gwnmarkcts.jpeg?q=70",
    rating: 4.7,
    reviews: 198,
    inStock: true,
    features: ["27.5-inch wheels", "Hybrid design", "Rigid suspension", "Steel frame", "Premium build"]
  },
  {
    name: "Avon Buke Rider 27.5T",
    brand: "Avon",
    category: "Mountain",
    price: 21999,
    originalPrice: 26999,
    discount: 19,
    description: "Stylish green MTB with suspension and disc brakes",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/f/b/9/buke-rider-27-5t-stylish-green-mtb-with-suspension-and-disc-original-imah89gvzna2ptgx.jpeg?q=70",
    rating: 4.5,
    reviews: 145,
    inStock: true,
    features: ["27.5-inch wheels", "Suspension", "Disc brakes", "Stylish design", "Green color"]
  },
  {
    name: "Avon Buke Draco 26T",
    brand: "Avon",
    category: "Mountain",
    price: 15999,
    originalPrice: 19999,
    discount: 20,
    description: "26T mountain bike with 18.5 inch steel frame",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/f/i/v/buke-draco-26t-mtb-26inch-wheel-18-5inch-steel-frame-26-18-5-original-imah8bkyhav3tghv.jpeg?q=70",
    rating: 4.3,
    reviews: 178,
    inStock: true,
    features: ["26-inch wheels", "18.5 inch frame", "Steel construction", "Mountain bike", "Durable build"]
  },
  {
    name: "Avon Mars Semi Fat Tire 24T",
    brand: "Avon",
    category: "Mountain",
    price: 9499,
    originalPrice: 12499,
    discount: 24,
    description: "Another variant of Mars semi fat tire with different specifications",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/v/c/d/mars-semi-fat-tire-24t-ibc-steel-frame-24-14-avon-78-74-single-original-imah89gwpkmzxgzc.jpeg?q=70",
    rating: 4.2,
    reviews: 134,
    inStock: true,
    features: ["24-inch wheels", "Semi fat tires", "IBC steel frame", "Single speed", "Adventure ready"]
  },
  {
    name: "Avon Buke BMX Type",
    brand: "Avon",
    category: "Mountain",
    price: 7999,
    originalPrice: 9999,
    discount: 20,
    description: "BMX style bicycle with 11 inch frame and broad tyres",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/p/r/f/buke-bmx-type-11inch-frame-broad-tyres-20-11-avon-20-32-single-original-imah8bh53dvehrfy.jpeg?q=70",
    rating: 4.1,
    reviews: 89,
    inStock: true,
    features: ["20-inch wheels", "11 inch frame", "Broad tyres", "BMX style", "Single speed"]
  }
];

async function seedAvonBikes() {
  try {
    // Clear existing Avon bikes
    await Product.deleteMany({ brand: 'Avon' });
    console.log('Cleared existing Avon bikes');

    // Insert new Avon bikes
    const result = await Product.insertMany(avonBikes);
    console.log(`Successfully added ${result.length} Avon bikes to the database`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding Avon bikes:', error);
    mongoose.connection.close();
  }
}

seedAvonBikes(); 