const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  // Firefox products
  { brand: 'Firefox', name: 'Gypsy', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dw0bd5f594/all_images/112790611_main/Large/Gypsy(2).png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 32000, category: 'Geared' },
  { brand: 'Firefox', name: 'Firefox 1', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dw2221430d/all_images/112794341_main/1.png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 34000, category: 'Geared' },
  { brand: 'Firefox', name: 'Rapide', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dw6829bd17/all_images/112684231_main/large/rapide-1.png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 35000, category: 'Geared' },
  { brand: 'Firefox', name: 'RRPD', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dwb5a1fa78/all_images/112791011_main/large/rrpd(2).png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 35500, category: 'Geared' },
  { brand: 'Firefox', name: 'Firefox 2', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dw58e2849e/all_images/112992811_main/1.png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 36000, category: 'Geared' },
  { brand: 'Firefox', name: 'Firefox 3', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dwbfefde22/all_images/112795411_main/1.png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 37000, category: 'Geared' },
  { brand: 'Firefox', name: 'Firefox 4', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dwc175c6f8/all_images/112796211_main/1.png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 38000, category: 'Geared' },
  { brand: 'Firefox', name: 'Mountana', image: 'https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-firefox-master/default/dw662af25a/all_images/112993812_main/mountana1.png?sh=298&cx=10&cy=125&cw=1004&ch=774&sfrm=png', price: 39000, category: 'Geared' },

  // Hero products (deduplicated)
  { brand: 'Hero', name: 'Rove IC 26', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/6/n/o/rove-ic-26-17-hero-94-single-speed-original-imahdq44m22havry.jpeg?q=70', price: 12000, category: 'Geared' },
  { brand: 'Hero', name: 'Redeem IC', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/g/r/redeem-ic-wheel-size-26-non-suspension-power-brake-26-17-hero-original-imah4a5hcgwbpbdk.jpeg?q=70', price: 11500, category: 'Geared' },
  { brand: 'Hero', name: 'Rove IC 27.5', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/k/l/d/rove-ic-27-5-18-hero-100-single-speed-original-imahdq44yjdsdscf.jpeg?q=70', price: 13000, category: 'Geared' },
  { brand: 'Hero', name: 'Rove 26', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/x/j/g/rove-26-17-hero-94-single-speed-original-imahdq44jp7hbvzp.jpeg?q=70', price: 11000, category: 'Geared' },
  { brand: 'Hero', name: 'Miss India Gold', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/g/4/q/miss-india-gold-single-speed-26-t-cycle-for-girl-women-26-17-original-imah79yvuhfhyw4t.jpeg?q=70', price: 10500, category: 'City' },
  { brand: 'Hero', name: 'EC Next', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/q/u/m/ec-next-26t-sports-fs-vb-bk-or-skd-alfa-26-17-5-hero-69-single-original-imahdq446phrxttm.jpeg?q=70', price: 12500, category: 'Geared' },
  { brand: 'Hero', name: 'Crystal 20', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/a/e/k/crystal-20-10-hero-70-single-speed-original-imahckvtcdrse3en.jpeg?q=70', price: 9000, category: 'Kids' },
  { brand: 'Hero', name: 'Next 2.0 IBC', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/i/r/w/next-2-0-ibc-wheel-size-26-non-suspension-power-brake-quick-original-imah78wjffbbga9d.jpeg?q=70', price: 11000, category: 'Geared' },
  { brand: 'Hero', name: 'Next 24', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/d/l/i/next-24-15-5-hero-61-single-speed-original-imahdq44w49hzthg.jpeg?q=70', price: 9500, category: 'Kids' },
  { brand: 'Hero', name: 'Miss India Springdale', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/c/h/n/miss-india-springdale-front-suspension-power-brake-26-2-40-wide-original-imahygkmysydqkgk.jpeg?q=70', price: 10000, category: 'City' },
  { brand: 'Hero', name: 'Miss India Reeva', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/t/l/f/miss-india-reeva-ic-24-15-5-hero-65-single-speed-original-imagtvp7bnjm2nhf.jpeg?q=70', price: 9800, category: 'Kids' },
  { brand: 'Hero', name: 'Sprint Blunt', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/z/m/s/sprint-blunt-front-suspension-semi-fat-tyres-27-2-40-dual-disc-original-imagybsgezfx9f98.jpeg?q=70', price: 14000, category: 'Geared' },
  { brand: 'Hero', name: 'Sprint Flanker', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/5/m/s/sprint-flanker-front-suspension-semi-fat-tyres-27-2-40-dual-disc-original-imahfwhgzc78zxmh.jpeg?q=70', price: 14500, category: 'Geared' },
  { brand: 'Hero', name: 'Riot DC', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/a/r/o/riot-dc-26-18-hero-100-single-speed-original-imahdq44xzw52udh.jpeg?q=70', price: 12000, category: 'Geared' },
  { brand: 'Hero', name: 'Monk', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/b/d/e/monk-wheel-size-26-300-front-suspension-dual-disc-brake-26-17-original-imahysv8ssfvyg43.jpeg?q=70', price: 15000, category: 'Geared' },
  { brand: 'Hero', name: 'Hero Next 26T', image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/1/d/j/hero-next-26t-bicycle-for-12-years-unisex-26-17-rrtrading-20-original-imagsyysu9hb3bg7.jpeg?q=70', price: 10000, category: 'Kids' },
  // Avon, Leader, East Coast, and other brands can be added similarly
];

async function addProducts() {
    await mongoose.connect('mongodb://localhost:27017/bicycleKart');
  await Product.deleteMany({}); // Optional: clear existing products
  await Product.insertMany(products);
  console.log('Products added!');
  await mongoose.disconnect();
}

addProducts(); 