const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/bicycleKart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const firefoxBikes = [
  {
    name: "Firefox Bad Attitude 8 700C",
    brand: "Firefox",
    category: "Mountain",
    price: 15999,
    originalPrice: 18999,
    discount: 16,
    description: "700C mountain bike with 21 gears, 19.5 inch frame, premium Firefox quality",
    image: "https://rukminim2.flixcart.com/image/416/416/ksqeky80/cycle/1/t/x/bad-attitude-8-700c-19-5-firefox-bikes-76-21-gear-original-imag68hzjfjuwqyc.jpeg?q=70&crop=false",
    rating: 4.6,
    reviews: 234,
    inStock: true,
    features: ["700C wheels", "21 gears", "19.5 inch frame", "Mountain bike", "Premium build"]
  },
  {
    name: "Firefox Dominator 24D",
    brand: "Firefox",
    category: "Mountain",
    price: 12999,
    originalPrice: 15499,
    discount: 16,
    description: "24 inch mountain bike with 21 gears, 13 inch frame, perfect for trails",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/j/w/5/dominator-24-d-24-13-firefox-68-21-gear-original-imahft96ycpbmbhg.jpeg?q=70",
    rating: 4.4,
    reviews: 189,
    inStock: true,
    features: ["24 inch wheels", "21 gears", "13 inch frame", "Trail ready", "Durable construction"]
  },
  {
    name: "Firefox Charger 29D",
    brand: "Firefox",
    category: "Mountain",
    price: 17999,
    originalPrice: 21499,
    discount: 16,
    description: "29 inch mountain bike with 27 gears, 16.5 inch frame, advanced features",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/7/d/a/charger-29-d-29-16-5-firefox-80-27-gear-original-imahft6fugjdwxac.jpeg?q=70",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    features: ["29 inch wheels", "27 gears", "16.5 inch frame", "Advanced features", "Professional grade"]
  },
  {
    name: "Firefox Rapide 700C",
    brand: "Firefox",
    category: "Mountain",
    price: 13999,
    originalPrice: 16499,
    discount: 15,
    description: "700C mountain bike with 21 gears, 18 inch frame, speed and agility",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/m/i/v/rapide-700c-18-firefox-76-21-gear-original-imah28muycnhcxdb.jpeg?q=70",
    rating: 4.3,
    reviews: 98,
    inStock: true,
    features: ["700C wheels", "21 gears", "18 inch frame", "Speed focused", "Agile handling"]
  },
  {
    name: "Firefox Gypsy 700C",
    brand: "Firefox",
    category: "Mountain",
    price: 11999,
    originalPrice: 14499,
    discount: 17,
    description: "700C mountain bike with 21 gears, 18 inch frame, adventure ready",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/c/6/b/gypsy-700c-18-firefox-76-21-gear-original-imah28mczqupw5h7.jpeg?q=70",
    rating: 4.5,
    reviews: 127,
    inStock: true,
    features: ["700C wheels", "21 gears", "18 inch frame", "Adventure ready", "Reliable performance"]
  }
];

async function seedFirefoxBikes() {
  try {
    // Clear existing Firefox bikes
    await Product.deleteMany({ brand: 'Firefox' });
    console.log('Cleared existing Firefox bikes');

    // Insert new Firefox bikes
    const result = await Product.insertMany(firefoxBikes);
    console.log(`Successfully added ${result.length} Firefox bikes to the database`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding Firefox bikes:', error);
    mongoose.connection.close();
  }
}

seedFirefoxBikes(); 