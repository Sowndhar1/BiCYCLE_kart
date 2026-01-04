# 🚲 BicycleKart - Multi-Brand Bicycle Ecommerce Website

A modern, full-stack ecommerce platform for multi-brand bicycle sales, inspired by Hero Cycles and featuring top Indian bicycle brands like Hero Lectro, Firefox, and Avon.

## ✨ Features

### 🎨 **Modern UI/UX Design**
- **Hero Cycles-inspired design** with modern aesthetics
- **3D Robot Model** integration on signup page using Spline
- **Responsive design** that works on all devices
- **Smooth animations** using Framer Motion
- **Material-UI components** for consistent design

### 🏪 **Multi-Brand Support**
- **Hero Cycles** - India's most trusted bicycle brand
- **Hero Lectro** - Electric cycles for modern India
- **Firefox** - Premium mountain bikes
- **Avon** - Quality bicycles for everyone
- **BicycleKart** - Own brand accessories

### 🚴 **Product Categories**
- **E-Cycles** - Electric bicycles with smart features
- **Mountain** - Off-road and adventure bikes
- **City** - Urban commuting bicycles
- **Kids** - Safe and fun children's bikes
- **Accessories** - Complete cycling gear

### 🔍 **Advanced Features**
- **Smart Search** with filters and sorting
- **Brand-specific filtering** and navigation
- **Category-based browsing** with subcategories
- **Product specifications** and detailed information
- **Discount and pricing** management
- **Stock management** with availability status
- **User reviews and ratings** system

### 🛒 **Ecommerce Functionality**
- **Shopping cart** with persistent storage
- **User authentication** (signup/login)
- **Product details** with multiple images
- **Add to cart** functionality
- **Checkout process** (ready for payment integration)
- **Order management** system

### 📱 **User Experience**
- **Intuitive navigation** with dropdown menus
- **Mobile-responsive** design
- **Fast loading** with optimized images
- **Search suggestions** and autocomplete
- **Wishlist** functionality (ready for implementation)
- **Product comparison** features

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern React with latest features
- **Material-UI (MUI)** - Component library
- **Framer Motion** - Animation library
- **React Router** - Navigation
- **Spline React** - 3D model integration
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication (ready for implementation)

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Git** - Version control

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mernStack(50%)
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Create a database named `bicycleKart`

5. **Seed the database**
   ```bash
   cd ../backend
   node seeder.js
   ```

6. **Start the development servers**

   **Backend (Terminal 1):**
   ```bash
   cd backend
   npm start
   ```
   Server will run on: `http://localhost:4000`

   **Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm start
   ```
   App will run on: `http://localhost:3000`

## 📁 Project Structure

```
mernStack(50%)/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── models/
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── product.js
│   ├── server.js
│   └── seeder.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProductFilters.js
│   │   ├── context/
│   │   │   └── CartContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Signup.js
│   │   │   ├── Login.js
│   │   │   ├── Shop.js
│   │   │   ├── ProductDetails.js
│   │   │   ├── Cart.js
│   │   │   └── ...
│   │   └── App.js
│   └── package.json
└── README.md
```

## 🎯 Key Features Explained

### 1. **3D Model Integration**
The signup page features an interactive 3D robot model using Spline, creating an engaging user experience that sets the website apart from competitors.

### 2. **Multi-Brand Architecture**
The system supports multiple bicycle brands with:
- Brand-specific product catalogs
- Brand filtering and navigation
- Brand-specific styling and colors
- Individual brand pages and collections

### 3. **Advanced Product Management**
- **Comprehensive product data** including specifications, features, and images
- **Multiple image support** for each product
- **Pricing management** with original prices and discounts
- **Stock tracking** with availability status
- **Category and subcategory** organization

### 4. **Smart Search & Filtering**
- **Text search** across product names, descriptions, and brands
- **Category filtering** for easy navigation
- **Brand filtering** for brand-specific browsing
- **Price range filtering** for budget-conscious shoppers
- **Sorting options** (price, rating, newest, etc.)

### 5. **User Experience Features**
- **Responsive design** that works on all devices
- **Smooth animations** and transitions
- **Intuitive navigation** with dropdown menus
- **Shopping cart** with persistent storage
- **User authentication** system

## 🔧 API Endpoints

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/new-arrivals` - Get new arrivals
- `GET /api/products/best-sellers` - Get best sellers
- `GET /api/products/brand/:brand` - Get products by brand
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search` - Search products
- `GET /api/products/filters` - Get filter options

### Authentication
- `POST /api/signup` - User registration
- `POST /api/login` - User login
- `GET /api/profile` - Get user profile

## 🎨 Design System

### Color Palette
- **Primary**: `#4f8ef7` (Blue)
- **Secondary**: `#3ad29f` (Green)
- **Accent**: `#00ff88` (Bright Green)
- **Brand Colors**:
  - Hero Cycles: `#e74c3c` (Red)
  - Hero Lectro: `#00ff88` (Green)
  - Firefox: `#3498db` (Blue)
  - Avon: `#f39c12` (Orange)

### Typography
- **Primary Font**: Montserrat, Poppins, sans-serif
- **Headings**: Bold weights (700-900)
- **Body Text**: Regular weight (400-600)

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables
2. Deploy to platforms like Heroku, Railway, or DigitalOcean
3. Configure MongoDB Atlas for production

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or AWS S3
3. Configure proxy settings for API calls

## 🔮 Future Enhancements

### Planned Features
- **Payment Gateway Integration** (Stripe/Razorpay)
- **Order Management System**
- **Admin Dashboard**
- **Email Notifications**
- **Product Reviews & Ratings**
- **Wishlist Functionality**
- **Product Comparison**
- **Advanced Analytics**
- **Multi-language Support**
- **PWA Features**

### Technical Improvements
- **Image Optimization** with WebP format
- **Caching Strategy** implementation
- **Performance Optimization**
- **SEO Optimization**
- **Security Enhancements**
- **Testing Suite** (Jest, Cypress)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**BicycleKart Team**
- A modern ecommerce solution for multi-brand bicycle sales
- Inspired by Hero Cycles and designed for the Indian market

## 🙏 Acknowledgments

- **Hero Cycles** for design inspiration
- **Material-UI** for the component library
- **Spline** for 3D model integration
- **Framer Motion** for animations
- **MongoDB** for the database solution

---

**🚲 Ready to revolutionize bicycle shopping in India!** 