import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Grid, 
  Typography, 
  Button, 
  Box, 
  Divider, 
  IconButton,
  Paper
} from '@mui/material';
import { 
  Delete as DeleteIcon, 
  ArrowBack as ArrowBackIcon,
  LocalShipping
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateCartItem, clearCart } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleQuantityChange = (productId, newQuantity) => {
    const quantity = Math.max(1, Math.min(99, parseInt(newQuantity) || 1));
    updateCartItem(productId, quantity);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping for demo
  const tax = subtotal * 0.18; // 18% tax
  const total = subtotal + shipping + tax;

  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty. Please add some items before checking out.');
      return;
    }

    if (!user) {
      if (window.confirm('You need to sign in to proceed to checkout. Would you like to sign in now?')) {
        navigate('/login', { state: { from: '/cart' } });
      }
      return;
    }

    // Proceed to checkout
    setIsCheckingOut(true);
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 6, minHeight: '60vh' }}>
        <Box textAlign="center" py={10}>
          <Box
            component={motion.div}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src="/empty-cart.svg" 
              alt="Empty Cart" 
              style={{ width: '200px', height: '200px', opacity: 0.8, marginBottom: '2rem' }}
            />
          </Box>
          <Typography variant="h5" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography color="textSecondary" paragraph>
            Looks like you haven't added anything to your cart yet.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/shop')}
            sx={{ mt: 2, px: 4, py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box mb={4}>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          sx={{ textTransform: 'none', color: 'text.secondary' }}
        >
          Back to Shop
        </Button>
      </Box>

      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Your Cart
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 2 }}>
            {cart.map((item) => (
              <Box key={item._id} mb={3}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={3}>
                    <Box 
                      component="img"
                      src={item.images?.[0] || '/placeholder-product.jpg'}
                      alt={item.name}
                      sx={{ 
                        width: '100%', 
                        height: '140px', 
                        objectFit: 'cover',
                        borderRadius: 1
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={9}>
                    <Box display="flex" flexDirection="column" height="100%">
                      <Box flexGrow={1}>
                        <Typography variant="h6" component="h2" gutterBottom>
                          {item.name}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" gutterBottom>
                          Color: {item.color || 'Black'}
                        </Typography>
                        <Typography variant="h6" color="primary" gutterBottom>
                          ₹{item.price.toLocaleString()}
                        </Typography>
                      </Box>
                      
                      <Box display="flex" alignItems="center" mt={2}>
                        <Box display="flex" alignItems="center" mr={3}>
                          <Button 
                            onClick={() => handleQuantityChange(item._id, item.qty - 1)}
                            size="small"
                            sx={{ minWidth: '32px' }}
                          >
                            -
                          </Button>
                          <Typography mx={2}>
                            {item.qty}
                          </Typography>
                          <Button 
                            onClick={() => handleQuantityChange(item._id, item.qty + 1)}
                            size="small"
                            sx={{ minWidth: '32px' }}
                          >
                            +
                          </Button>
                        </Box>
                        
                        <IconButton 
                          onClick={() => removeFromCart(item._id)}
                          size="small"
                          sx={{ color: 'error.main' }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
                {cart.length > 1 && <Divider sx={{ mt: 3 }} />}
              </Box>
            ))}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 2, position: 'sticky', top: '20px' }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, pb: 1, borderBottom: '1px solid #e0e0e0' }}>
              Order Summary
            </Typography>
            
            <Box mb={2}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body1">Subtotal</Typography>
                <Typography variant="body1">₹{subtotal.toLocaleString()}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body1">Shipping</Typography>
                <Typography variant="body1" color={shipping === 0 ? 'success.main' : 'inherit'}>
                  {shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString()}`}
                </Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body1">Tax (18%)</Typography>
                <Typography variant="body1">₹{tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box display="flex" justifyContent="space-between" mb={3}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Total</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  ₹{total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </Typography>
              </Box>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleProceedToCheckout}
              disabled={isCheckingOut || cart.length === 0}
              startIcon={<LocalShipping />}
              sx={{
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '1rem',
                '&:hover': {
                  transform: 'translateY(-1px)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
            </Button>

            {!user && (
              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ 
                  mt: 2, 
                  textAlign: 'center',
                  fontSize: '0.8rem'
                }}
              >
                Sign in for faster checkout and order tracking
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;