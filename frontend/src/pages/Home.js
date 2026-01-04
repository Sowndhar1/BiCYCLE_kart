import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Button,
  IconButton,
  Paper,
  Chip,
  useTheme,
  useMediaQuery,
  Snackbar, 
  Alert
} from '@mui/material';
import {
  ArrowBackIos,
  ArrowForwardIos,
  PlayArrow,
  Pause,
  Bolt,
  Terrain,
  DirectionsBike,
  Build,
  ArrowForward
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { user, showLoginSuccess, setShowLoginSuccess, loginSuccessMessage, logout } = useUser();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Banner data
  const banners = [
    {
      id: 1,
      title: "HERO CYCLES",
      subtitle: "India's Leading Bicycle Brand",
      image: "https://www.herocycles.com/on/demandware.static/-/Sites-HeroCycles-Library/default/dw0203d4bc/Homepage/Topbanner/NewImages/Banner-jumpshot-desktop.jpg",
      color: "#e53935"
    },
    {
      id: 2,
      title: "FIREFOX BIKES",
      subtitle: "Adventure Awaits",
      image: "https://www.firefoxbikes.com/dw/image/v2/BGQH_PRD/on/demandware.static/-/Sites-HeroFirefox-Library/default/dw79cf0e90/Homepage_banner/super_premium_bike/Cosmic_Gazer_Banner_H.jpg?sh=1000&sfrm=jpg&q=70",
      color: "#ff9800"
    },
    {
      id: 3,
      title: "AVON CYCLES",
      subtitle: "Quality & Performance",
      image: "https://avoncycles.com/public/data/banner/blog/05-july/JULY-01.jpg",
      color: "#4caf50"
    },
    {
      id: 4,
      title: "E-VEHICLES",
      subtitle: "The Future of Urban Mobility",
      image: "https://www.herolectro.com/on/demandware.static/-/Sites-heroLectro-Library/default/dw5a674204/YourmodeYourstyle/Pedalec_1920pxX1134px-copy-min.jpg",
      color: "#1976d2"
    }
  ];

  // Add brand cover images
  const brandImages = {
    "Hero Cycles": "https://m.media-amazon.com/images/I/61vtvnvQFuL._SX679_.jpg",
    "Atlas Cycles": "https://m.media-amazon.com/images/I/617i1fDjyCL._AC_UY218_.jpg",
    "Hercules": "https://m.media-amazon.com/images/I/81iGY5oaLmL._AC_UY218_.jpg",
    "BSA Cycles": "https://m.media-amazon.com/images/I/51IKw3bJmtL._AC_UY218_.jpg",
    "Avon Cycles": "https://m.media-amazon.com/images/I/51LNArMD3tL._AC_UY218_.jpg",
    "Firefox Bikes": "https://images.unsplash.com/photo-1544191696-102dbdaeeaa5?w=400&h=300&fit=crop",
    "Mach City": "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=300&fit=crop"
  };

  // Define brands array for mapping
  const brands = [
    {
      name: "Hero Cycles",
      color: "#e53935",
      image: "https://m.media-amazon.com/images/I/61vtvnvQFuL._SX679_.jpg",
      hq: "Ludhiana, Punjab",
      details: [
        "Budget to mid-range bicycles"
      ]
    },
    {
      name: "Atlas Cycles",
      color: "#1976d2",
      image: "https://m.media-amazon.com/images/I/617i1fDjyCL._AC_UY218_.jpg",
      hq: "Oldest Indian brand",
      details: [
        "Reliable, durable cycles"
      ]
    },
    {
      name: "Hercules",
      color: "#ff9800",
      image: "https://m.media-amazon.com/images/I/81iGY5oaLmL._AC_UY218_.jpg",
      hq: "TI Cycles (Murugappa)",
      details: [
        "Rugged, youth cycles"
      ]
    },
    {
      name: "BSA Cycles",
      color: "#43a047",
      image: "https://m.media-amazon.com/images/I/51IKw3bJmtL._AC_UY218_.jpg",
      hq: "Also from TI Cycles",
      details: [
        "Kids, ladies, hybrid bikes"
      ]
    },
    {
      name: "Avon Cycles",
      color: "#8d6e63",
      image: "https://m.media-amazon.com/images/I/51LNArMD3tL._AC_UY218_.jpg",
      hq: "Ludhiana",
      details: [
        "Commuter & kids’ cycles"
      ]
    },
    {
      name: "Mach City",
      color: "#607d8b",
      image: "https://m.media-amazon.com/images/I/81TsF5xvBmL._AC_UY218_.jpg",
      hq: "Sub-brand of BSA/TI",
      details: [
        "Urban, minimalist cycles"
      ]
    }
  ];

  const handleBrandClick = (brand) => {
    navigate(`/shop?brand=${encodeURIComponent(brand)}`);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % banners.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, banners.length]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      console.log('API Response:', response.data); // Debug log
      
      // Handle different response structures
      let productsData = [];
      if (response.data && Array.isArray(response.data)) {
        productsData = response.data;
      } else if (response.data && Array.isArray(response.data.products)) {
        productsData = response.data.products;
      } else if (response.data && response.data.data && Array.isArray(response.data.data)) {
        productsData = response.data.data;
      } else {
        console.warn('Unexpected API response structure:', response.data);
        productsData = [];
      }
      
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback data
      setProducts([
  {
    id: 1,
          name: "RIOT",
          brand: "HERO CYCLES",
          price: 9999,
          originalPrice: 14999,
          images: ["https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop"],
          isBestSeller: true,
          colors: ["#1976d2", "#e53935"],
          rating: 4.8,
          reviewCount: 156
  },
  {
    id: 2,
          name: "SLINGSHOT",
          brand: "HERO CYCLES",
          price: 12999,
          images: ["https://images.unsplash.com/photo-1544191696-102dbdaeeaa5?w=400&h=300&fit=crop"],
          isBestSeller: true,
          colors: ["#4caf50", "#2196f3", "#ff9800"],
          rating: 4.6,
          reviewCount: 89
  },
  {
    id: 3,
          name: "NEXT",
          brand: "HERO CYCLES",
          price: 6675,
          images: ["https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=400&h=300&fit=crop"],
          isBestSeller: true,
          colors: ["#000000"],
          rating: 4.7,
          reviewCount: 203
  },
  {
    id: 4,
          name: "F11",
          brand: "HERO CYCLES",
          price: 7125,
          images: ["https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop"],
          isBestSeller: true,
          colors: ["#2196f3"],
          rating: 4.5,
          reviewCount: 127
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleAddToCart = (product) => {
    console.log('Adding to cart:', product);
    // Add cart functionality here
  };

  const handleWishlist = (product) => {
    console.log('Wishlist:', product);
    // Add wishlist functionality here
  };

  const handleProductClick = (product) => {
    console.log('Product clicked:', product);
    // Navigate to product details page
    window.location.href = `/product/${product._id || product.id}`;
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa', position: 'relative' }}>
      {/* Login Success Notification */}
      <Snackbar
        open={showLoginSuccess}
        autoHideDuration={5000}
        onClose={() => setShowLoginSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setShowLoginSuccess(false)} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {loginSuccessMessage}
        </Alert>
      </Snackbar>

      {/* Main Content Area */}
      <Box sx={{ 
        width: '100%',
        '@media (max-width: 768px)': {
          width: '100%'
        }
      }}>
        {/* Welcome Greeting */}
        <Box sx={{ px: { xs: 2, md: 8 }, py: 2 }}>
          <Typography
            variant={isMobile ? 'h5' : 'h4'}
            sx={{
              fontFamily: 'Merriweather, serif',
              fontWeight: 600,
              color: '#2c3e50'
            }}
          >
            {`Welcome${user && user.firstName ? ", " + user.firstName : ''}`}
          </Typography>
        </Box>
        {/* Hero Banner Section */}
      <Box sx={{ position: 'relative', height: isMobile ? '60vh' : '70vh', overflow: 'hidden' }}>
        {/* Banner Images */}
        {banners.map((banner, index) => (
          <Box
            key={banner.id}
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
              width: '100%',
              height: '100%',
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${banner.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
            <Container maxWidth="lg">
                <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                <Box sx={{ textAlign: 'center', color: 'white' }}>
                  <Typography
                    variant={isMobile ? 'h3' : 'h1'}
                    sx={{
                      fontWeight: 700,
                    mb: 2,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                    }}
                  >
                    {banner.title}
                  </Typography>
                  <Typography
                    variant={isMobile ? 'h6' : 'h4'}
                    sx={{
                      mb: 4,
                      fontWeight: 300,
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                    }}
                  >
                    {banner.subtitle}
                  </Typography>
                  <Button 
                    variant="contained" 
                    size="large" 
                    sx={{ 
                      backgroundColor: banner.color,
                      color: 'white',
                      px: 4,
                      py: 1.5,
                      borderRadius: 3, 
                      fontWeight: 600,
                      fontSize: '1.1rem', 
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: banner.color,
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                      }
                    }} 
                  >
                    Explore Collection
                  </Button>
              </Box>
            </motion.div>
            </Container>
          </Box>
          ))}

          {/* Navigation Arrows */}
          <IconButton
            onClick={prevSlide}
            sx={{
              position: 'absolute',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.3)'
            }
            }}
          >
          <ArrowBackIos />
          </IconButton>
          <IconButton
            onClick={nextSlide}
            sx={{
              position: 'absolute',
              right: 20,
              top: '50%',
              transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.3)'
            }
            }}
          >
          <ArrowForwardIos />
          </IconButton>

        {/* Play/Pause Button */}
        <IconButton
          onClick={() => setIsPlaying(!isPlaying)}
          sx={{
            position: 'absolute',
            bottom: 20,
            right: 20,
            backgroundColor: 'rgba(255,255,255,0.2)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.3)'
            }
          }}
        >
          {isPlaying ? <Pause /> : <PlayArrow />}
        </IconButton>

        {/* Dots Indicator */}
        <Box sx={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)' }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {banners.map((_, index) => (
              <Box
                key={index}
                onClick={() => setCurrentSlide(index)}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: index === currentSlide ? 'white' : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </Box>
          </Box>
        </Box>

      {/* Top Brands Section */}
      <Box sx={{
        backgroundImage: "url('/brands-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        py: { xs: 6, md: 8 }
      }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Horizontal Title Above Grid */}
          <Box sx={{ textAlign: 'left', mb: 2, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', width: '100%' }}>
            <Typography variant="subtitle1" sx={{ color: '#444', fontWeight: 400, letterSpacing: 2, fontSize: { xs: 16, md: 18 }, mb: 0, ml: 1 }}>
              EXPLORE
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 900, color: '#333', letterSpacing: 1, fontSize: { xs: 32, md: 44 }, lineHeight: 1, ml: 0 }}>
              OUR BRANDS
            </Typography>
          </Box>
          {/* 2-4 Triangle Card Layout */}
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: { xs: 2, md: 3 },
            width: '100%',
            mb: 4,
            minHeight: { xs: 400, md: 320 }
          }}>
            {/* Row 1: 2 cards */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 1, md: 2 }, mb: { xs: 0, md: -2 } }}>
              {[0,1].map((i, idx) => (
                <motion.div
                  key={brands[i].name}
                  initial={{ opacity: 0, scale: 0.7, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 + idx * 0.1 }}
                >
                  {brandCardTriangle(brands[i], i)}
                </motion.div>
              ))}
            </Box>
            {/* Row 2: 4 cards */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 1, md: 2 } }}>
              {[2,3,4,5].map((i, idx) => (
                <motion.div
                  key={brands[i].name}
                  initial={{ opacity: 0, scale: 0.7, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 + idx * 0.1 }}
                >
                  {brandCardTriangle(brands[i], i)}
                </motion.div>
              ))}
            </Box>
          </Box>
        </motion.div>
      </Container>
      </Box>

      {/* Best Sellers Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box sx={{ 
            textAlign: 'center', 
            mb: 6,
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/bike_banner_collage.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            px: { xs: 2, md: 4 },
            py: { xs: 4, md: 6 },
            width: '100vw',
            position: 'relative',
            left: '50%',
            marginLeft: '-50vw',
            borderRadius: 0
          }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: '#ffffff',
                mb: 2
              }}
            >
              EXPLORE BESTSELLERS
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#e0e0e0',
                fontWeight: 400
              }}
            >
              Discover our most popular bicycle models
            </Typography>
          </Box>

          {/* Product Grid */}
          <Box sx={{ position: 'relative' }}>
            {loading ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography>Loading products...</Typography>
              </Box>
            ) : Array.isArray(products) && products.length > 0 ? (
              <Grid container spacing={4} justifyContent="center">
                {products.slice(0, 6).map((product, index) => (
                  <Grid item xs={12} sm={6} md={4} key={product._id || product.id} sx={{ display: 'flex', height: 'auto' }}>
              <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <ProductCard
                        product={product}
                        onAddToCart={handleAddToCart}
                        onWishlist={handleWishlist}
                        onClick={() => handleProductClick(product)}
                      />
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="text.secondary">No products available</Typography>
              </Box>
            )}

            {/* View All Button */}
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: '#e53935',
                  color: '#e53935',
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#e53935',
                    color: 'white',
                    borderColor: '#e53935'
                  }
                }}
                onClick={() => navigate('/shop')}
              >
                View All Products
              </Button>
            </Box>
          </Box>
        </motion.div>
      </Container>

      {/* Features Section */}
      <Box sx={{ backgroundColor: 'white', py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center" alignItems="center">
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: '#e3f2fd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  <Typography variant="h4" sx={{ color: '#1976d2' }}>
                    🚚
                      </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Free Shipping
          </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  Free delivery on orders above ₹999
        </Typography>
        </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                    sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: '#e8f5e8',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  <Typography variant="h4" sx={{ color: '#4caf50' }}>
                    🔧
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Easy Returns
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  30-day return policy with full refund
                </Typography>
                      </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: '#fff3e0',
                          display: 'flex',
                          alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  <Typography variant="h4" sx={{ color: '#ff9800' }}>
                    💳
                  </Typography>
                        </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  EMI Available
                      </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  No-cost EMI starting from ₹605/month
                        </Typography>
                      </Box>
              </Grid>
          </Grid>
        </Container>
      </Box>
      </Box>
    </Box>
  );
};

// Helper function for triangle brand card (no button)
function brandCardTriangle(brand, idx) {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 0,
        borderRadius: 4,
        minWidth: { xs: 180, sm: 220, md: 240 },
        maxWidth: 260,
        height: { xs: 210, sm: 230, md: 240 },
        cursor: 'pointer',
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-8px) scale(1.04)',
          boxShadow: `0 8px 32px ${brand.color}33`,
          zIndex: 10
        }
      }}
      title={brand.name}
    >
      <Box
        sx={{
          width: '100%',
          aspectRatio: '4/2',
          background: `url(${brand.image}) center center/cover no-repeat`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: `4px solid ${brand.color}`,
          position: 'relative',
          transition: 'filter 0.2s',
          '&:hover': {
            filter: 'brightness(1.08) saturate(1.2)'
          }
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: '#fff8',
            px: 1.5,
            py: 0.5,
            borderRadius: 2,
            fontSize: 13,
            color: brand.color,
            fontWeight: 700,
            letterSpacing: 1,
            boxShadow: '0 2px 8px rgba(0,0,0,0.07)'
          }}
        >
          {brand.name}
        </Box>
      </Box>
      <Box sx={{ p: 2, background: '#fff' }}>
        <Typography variant="h6" fontWeight={700} color={brand.color} mb={0.5} sx={{ letterSpacing: 1, fontSize: 18 }}>{brand.name}</Typography>
        <Typography variant="body2" color="#666" mb={0.5}>
          <span role="img" aria-label="HQ">🏢</span> {brand.hq}
        </Typography>
        {brand.details.map((d, i) => (
          <Typography key={i} variant="body2" color="#333" sx={{ display: 'flex', alignItems: 'center', mb: 0.2, fontSize: 14 }}>
            {d.includes('Known for') && <span role="img" aria-label="Known for" style={{ marginRight: 4 }}>🚲</span>}
            {d.includes('Popular series') && <span role="img" aria-label="Popular series" style={{ marginRight: 4 }}>🔥</span>}
            {d.replace('Known for: ', '').replace('Popular series: ', '')}
          </Typography>
        ))}
      </Box>
    </Paper>
  );
}

export default Home; 