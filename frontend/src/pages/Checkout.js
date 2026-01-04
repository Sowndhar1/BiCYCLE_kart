import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import {
  Container,
  Typography,
  Button,
  Paper,
  TextField,
  FormControlLabel,
  Checkbox,
  Divider,
  Box,
  Alert,
  CircularProgress,
  Grid,
  Snackbar
} from '@mui/material';

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

const validatePhone = (phone) => {
  return /^\d{10}$/.test(phone);
};

const validateZipCode = (zip) => {
  return /^\d{6}$/.test(zip);
};

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    saveInfo: false
  });
  const [errors, setErrors] = useState({});

  // Pre-fill user data if available
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  // Redirect if no user or empty cart
  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [user, navigate, cart]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode) {
      newErrors.zipCode = 'ZIP code is required';
    } else if (!validateZipCode(formData.zipCode)) {
      newErrors.zipCode = 'ZIP code must be 6 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setIsSubmitting(true);
      setError('');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Clear cart after successful order
      clearCart();
      
      // Redirect to order confirmation
      navigate('/order-confirmation', { 
        state: { 
          orderNumber: `#${Math.floor(100000 + Math.random() * 900000)}`,
          items: cart,
          shippingAddress: formData
        } 
      });
    } catch (err) {
      console.error('Order submission error:', err);
      setError('Failed to place order. Please try again.');
      setOpenSnackbar(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calculate order summary
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal > 0 ? 0 : 0;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  if (!user || cart.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
        Checkout
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={4}>
          {/* Billing & Shipping Information */}
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid #e0e0e0', borderRadius: 2 }}>
              <Typography variant="h6" component="h2" sx={{ mb: 3, fontWeight: 600 }}>
                Shipping Information
              </Typography>
              
              <Grid container spacing={2}>
                {[
                  { name: 'firstName', label: 'First Name', type: 'text', grid: 6 },
                  { name: 'lastName', label: 'Last Name', type: 'text', grid: 6 },
                  { name: 'email', label: 'Email', type: 'email', grid: 6 },
                  { name: 'phone', label: 'Phone', type: 'tel', grid: 6 },
                  { name: 'address', label: 'Address', type: 'text', grid: 12, multiline: true },
                  { name: 'city', label: 'City', type: 'text', grid: 6 },
                  { name: 'state', label: 'State/Province', type: 'text', grid: 6 },
                  { name: 'zipCode', label: 'ZIP/Postal Code', type: 'text', grid: 6 }
                ].map((field) => (
                  <Grid item xs={12} sm={field.grid} key={field.name}>
                    <TextField
                      fullWidth
                      label={field.label}
                      name={field.name}
                      type={field.type}
                      value={formData[field.name]}
                      onChange={handleChange}
                      error={!!errors[field.name]}
                      helperText={errors[field.name]}
                      margin="normal"
                      variant="outlined"
                      multiline={field.multiline}
                      rows={field.multiline ? 2 : 1}
                      required
                    />
                  </Grid>
                ))}
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="saveInfo"
                        checked={formData.saveInfo}
                        onChange={handleChange}
                        color="primary"
                      />
                    }
                    label="Save this information for next time"
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 2, position: 'sticky', top: 20 }}>
              <Typography variant="h6" component="h2" sx={{ mb: 3, fontWeight: 600 }}>
                Order Summary
              </Typography>
              
              {/* Order Items */}
              <Box sx={{ mb: 3, maxHeight: '300px', overflowY: 'auto' }}>
                {cart.map((item) => (
                  <Box key={item._id} sx={{ display: 'flex', mb: 2, pb: 2, borderBottom: '1px solid #f5f5f5' }}>
                    <Box sx={{ width: 80, height: 80, borderRadius: 1, overflow: 'hidden', mr: 2, flexShrink: 0 }}>
                      <img
                        src={item.images?.[0] || '/placeholder-product.jpg'}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">Qty: {item.qty}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                        ₹{(item.price * item.qty).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
              
              {/* Order Totals */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                  <Typography variant="body2">₹{subtotal.toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Shipping</Typography>
                  <Typography variant="body2">{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString()}`}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Tax (18%)</Typography>
                  <Typography variant="body2">₹{tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    ₹{total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </Typography>
                </Box>
              </Box>
              
              {/* Payment Method */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>Payment Method</Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                  Cash on Delivery (COD) is the only available payment method at this time.
                </Alert>
              </Box>
              
              {/* Place Order Button */}
              <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting || cart.length === 0}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  '&:hover': {
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }
                }}
              >
                {isSubmitting ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Place Order'
                )}
              </Button>
              
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontSize: '0.75rem' }}>
                By placing your order, you agree to our Terms of Service and Privacy Policy.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Checkout;
