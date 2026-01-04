import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardActions, 
  Typography, 
  Button, 
  Chip, 
  Box, 
  Avatar,
  IconButton,
  Badge,
  Tooltip
} from '@mui/material';
import { 
  Favorite, 
  FavoriteBorder, 
  CompareArrows, 
  ShoppingCart,
  LocalOffer,
  Star
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const ProductCard = ({ product, onAddToCart, onWishlist, onClick }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '#000000');
  const { user } = useUser();
  const navigate = useNavigate();

  const calculateDiscount = () => {
    if (product.originalPrice && product.price) {
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    }
    return 0;
  };

  const calculateEMI = () => {
    if (product.price) {
      return Math.round(product.price / 11); // 11 months EMI
    }
    return 0;
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    navigate(`/product/${product._id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    
    if (!user) {
      if (window.confirm('You need to sign in to add items to your cart. Would you like to sign in now?')) {
        navigate('/login', { state: { from: window.location.pathname } });
      }
      return;
    }
    
    if (onAddToCart) {
      onAddToCart({ ...product, color: selectedColor });
      // Optional: Show success message or notification
    }
  };

  const discount = calculateDiscount();
  const emiAmount = calculateEMI();

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{ width: '100%', height: '100%' }}
    >
      <Card 
        sx={{ 
          width: 320,
          height: 520,
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid #f0f0f0',
          position: 'relative',
          overflow: 'visible',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#fff',
          '&:hover': {
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            transform: 'translateY(-4px)',
          },
          transition: 'all 0.3s ease'
        }}
        onClick={onClick}
      >
        {/* Brand Tag - Red Pill Shape */}
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 2
          }}
        >
          <Chip
            label={product.brand || "Hero Cycles"}
            size="small"
            sx={{
              backgroundColor: '#e74c3c',
              color: 'white',
              fontWeight: 600,
              fontSize: '0.75rem',
              height: 24,
              borderRadius: '12px',
              '& .MuiChip-label': {
                px: 1.5
              }
            }}
          />
        </Box>

        {/* Best Seller Badge */}
        {product.isBestSeller && (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              zIndex: 2
            }}
          >
            <Chip
              label="BEST SELLER"
              size="small"
              sx={{
                backgroundColor: '#4caf50',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.7rem',
                height: 20,
                borderRadius: '10px'
              }}
            />
          </Box>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <Box
            sx={{
              position: 'absolute',
              top: product.isBestSeller ? 40 : 12,
              right: 12,
              zIndex: 2,
            }}
          >
            <Chip
              label={`${discount}% OFF`}
              size="small"
              sx={{
                backgroundColor: '#ffc107',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.7rem',
                height: 20,
                borderRadius: '10px'
              }}
            />
          </Box>
        )}

        {/* Product Image */}
        <Box
          sx={{
            height: 220,
            background: '#f8f9fa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            borderBottom: '1px solid #f0f0f0'
          }}
        >
          <img
            src={product.image || '/placeholder-bike.jpg'}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease',
            }}
            onError={(e) => {
              e.target.src = '/placeholder-bike.jpg';
            }}
          />
        </Box>

        <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {/* Product Name */}
          <Typography 
            variant="h6" 
            component="h3"
            sx={{ 
              fontWeight: 700, 
              mb: 1,
              fontSize: '1.1rem',
              color: '#2c3e50',
              lineHeight: 1.3
            }}
          >
            {product.name || "Hero Sprint Pro Mountain Bike"}
          </Typography>
          
          {/* Rating */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <Star sx={{ color: '#ffc107', fontSize: 18 }} />
            <Typography variant="body2" sx={{ ml: 0.5, color: '#666', fontWeight: 500 }}>
              {product.rating || 4.7} ({product.reviewCount || 128} reviews)
            </Typography>
          </Box>

          {/* Price Section */}
          <Box sx={{ mb: 2, flexGrow: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 700, 
                  color: '#e74c3c',
                  fontSize: '1.4rem'
                }}
              >
                ₹ {product.price?.toLocaleString() || '25,000'}
              </Typography>
              {product.originalPrice && (
                <Typography 
                  variant="body1" 
                  sx={{ 
                    textDecoration: 'line-through', 
                    color: '#999',
                    fontSize: '1rem',
                    fontWeight: 500
                  }}
                >
                  ₹ {product.originalPrice.toLocaleString()}
                </Typography>
              )}
            </Box>
            
            {/* Additional Info */}
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666', 
                fontSize: '0.8rem',
                mb: 0.5
              }}
            >
              Price is inclusive of taxes
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#4caf50', 
                fontWeight: 600,
                fontSize: '0.8rem'
              }}
            >
              EMI starts at ₹ {emiAmount.toLocaleString()}
            </Typography>
          </Box>
        </CardContent>

        <CardActions sx={{ p: 2.5, pt: 0, mt: 'auto', flexShrink: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, width: '100%' }}>
            <Box sx={{ display: 'flex', gap: 1.5, width: '100%' }}>
              {/* Wishlist Button */}
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  if (!user) {
                    if (window.confirm('Please sign in to add items to your wishlist. Sign in now?')) {
                      navigate('/login', { state: { from: window.location.pathname } });
                    }
                    return;
                  }
                  setIsWishlisted(!isWishlisted);
                  onWishlist?.(product);
                }}
                sx={{
                  color: isWishlisted ? '#e74c3c' : '#999',
                  '&:hover': {
                    color: '#e74c3c',
                    transform: 'scale(1.1)'
                  },
                  transition: 'all 0.2s ease',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  p: 1
                }}
              >
                {isWishlisted ? <Favorite /> : <FavoriteBorder />}
              </IconButton>

              {/* View Details Button */}
              <Button
                variant="outlined"
                fullWidth
                sx={{
                  color: '#1976d2',
                  borderColor: '#1976d2',
                  fontWeight: 600,
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  py: 1,
                  '&:hover': {
                    backgroundColor: 'rgba(25, 118, 210, 0.04)',
                    borderColor: '#1565c0',
                    color: '#1565c0'
                  },
                  transition: 'all 0.2s ease',
                  '&:active': {
                    transform: 'translateY(1px)'
                  }
                }}
                onClick={handleViewDetails}
              >
                VIEW DETAILS
              </Button>
            </Box>

            {/* Add to Cart Button */}
            <Button
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: '#1976d2',
                color: 'white',
                fontWeight: 600,
                borderRadius: '8px',
                textTransform: 'none',
                fontSize: '0.9rem',
                py: 1.5,
                '&:hover': {
                  backgroundColor: '#1565c0',
                  boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)'
                },
                transition: 'all 0.2s ease',
                '&:active': {
                  transform: 'translateY(1px)'
                }
              }}
              onClick={handleAddToCart}
              startIcon={<ShoppingCart />}
            >
              ADD TO CART
            </Button>
          </Box>
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default ProductCard;