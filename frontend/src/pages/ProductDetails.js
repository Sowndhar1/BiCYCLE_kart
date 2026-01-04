import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  Box, 
  Typography, 
  Button, 
  Select, 
  MenuItem, 
  InputLabel, 
  FormControl, 
  Snackbar, 
  Alert, 
  CircularProgress, 
  TextField, 
  IconButton,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Breadcrumbs,
  Link,
  Stack
} from '@mui/material';
import { 
  ArrowBack, 
  ShoppingCart, 
  LocalOffer, 
  Star, 
  Share, 
  ExpandMore,
  CheckCircle,
  LocalShipping,
  Security,
  Support,
  PlayArrow,
  NavigateNext,
  Favorite
} from '@mui/icons-material';
import { motion } from 'framer-motion';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [selectedSize, setSelectedSize] = useState('26 INCH');
  const [selectedColor, setSelectedColor] = useState('White');
  const [zipcode, setZipcode] = useState('');
  const [deliveryMsg, setDeliveryMsg] = useState('');
  const [currentImage, setCurrentImage] = useState(0);

  // Mock product images for gallery
  const productImages = [
    product?.image,
    'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/m/i/v/rapide-700c-18-firefox-76-21-gear-original-imah28muycnhcxdb.jpeg?q=70',
    'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/c/6/b/gypsy-700c-18-firefox-76-21-gear-original-imah28mczqupw5h7.jpeg?q=70',
    'https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/w/s/x/hulk-20t-bmx-double-disc-fat-tyres-premium-quality-semi-original-imaha69yfnnc76eg.jpeg?q=70'
  ].filter(Boolean);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setSnackbar({ open: true, message: 'Added to cart!', severity: 'success' });
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleSnackbarClose = () => setSnackbar({ ...snackbar, open: false });

  const handleCheckDelivery = () => {
    if (zipcode.length === 6 && /^\d{6}$/.test(zipcode)) {
      setDeliveryMsg('Delivery by 27 Jul, Sunday if ordered before 1:59 AM');
    } else {
      setDeliveryMsg('Please enter a valid 6-digit zipcode.');
    }
  };

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
      <CircularProgress size={60} />
    </Box>
  );
  
  if (error || !product) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
      <Typography color="error" variant="h6">{error || 'Product not found.'}</Typography>
    </Box>
  );

  const originalPrice = product.originalPrice || product.price * 1.2;
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <Box sx={{ backgroundColor: '#f4f6fb', minHeight: '100vh', py: 4 }}>
      <Box maxWidth={1300} mx="auto" px={2}>
        <Grid container spacing={3}>
          {/* LEFT: Image gallery */}
          <Grid item xs={12} md={6}>
            <Box sx={{ bgcolor: '#fff', p: 3, borderRadius: 2, boxShadow: 2 }}>
              <Box sx={{ width: '100%', height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #f0f0f0', borderRadius: 1 }}>
                <img src={productImages[currentImage] || product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </Box>
              <Box sx={{ display: 'flex', gap: 1, mt: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                {productImages.map((img, idx) => (
                  <Box key={idx} onClick={() => setCurrentImage(idx)} sx={{ width: 64, height: 48, border: currentImage === idx ? '2px solid #2874f0' : '1px solid #e0e0e0', borderRadius: 1, cursor: 'pointer', p: 0.5 }}>
                    <img src={img} alt={`thumb-${idx}`} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* RIGHT: details */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: { md: 'sticky' }, top: 80 }}>
              <Box sx={{ bgcolor: '#fff', p: 3, borderRadius: 2, boxShadow: 2 }}>
                <Typography variant="h5" fontWeight={700} gutterBottom>{product.name}</Typography>
                {/* rating row */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Star sx={{ color: '#ffc107', fontSize: 20 }} />
                  <Typography variant="body2" fontWeight={600}>{product.rating || 4.3}</Typography>
                  <Typography variant="body2" color="text.secondary">({product.reviewCount || 123} reviews)</Typography>
                </Box>

                {/* price row */}
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, mb: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="#388e3c">₹ {product.price.toLocaleString()}</Typography>
                  <Typography variant="h6" color="text.disabled" sx={{ textDecoration: 'line-through' }}>₹ {originalPrice.toLocaleString()}</Typography>
                  <Chip label={`${discount}% off`} color="success" size="small" />
                </Box>

                {/* offers/EMI */}
                <Typography variant="subtitle2" color="#388e3c" mb={2}>Bank Offer: Extra 10% off on Credit Cards</Typography>

                {/* Action buttons */}
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={3}>
                  <Button variant="contained" color="primary" onClick={handleAddToCart} sx={{ flex: 1, py: 1.5, fontWeight: 700 }}>ADD TO CART</Button>
                  <Button variant="contained" onClick={handleBuyNow} sx={{ flex: 1, py: 1.5, backgroundColor: '#ff9f00', '&:hover': { backgroundColor: '#fb8c00' }, fontWeight: 700 }}>BUY NOW</Button>
                </Stack>

                {/* Small details list */}
                <Box sx={{ mb:2 }}>
                  <Typography variant="subtitle2" fontWeight={700} mb={1}>Highlights</Typography>
                  <ul style={{ margin: 0, paddingLeft: 16 }}>
                    <li>Frame Size: {selectedSize}</li>
                    <li>Available Colours: 3</li>
                    <li>21 Speed Gears</li>
                    <li>Front Suspension</li>
                  </ul>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* SPEC & DESC ACCORDIONS */}
        <Box sx={{ mt: 4 }}>
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMore />}><Typography fontWeight={700}>Description</Typography></AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary">{product.description || 'High performance mountain bike designed for city and off-road adventures.'}</Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}><Typography fontWeight={700}>Specifications</Typography></AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={1}>
                <Grid item xs={6}><Typography variant="body2" color="text.secondary">Frame Material</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2">Aluminium</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="text.secondary">Brake Type</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2">Disc Brake</Typography></Grid>
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Box>

        <Snackbar 
          open={snackbar.open} 
          autoHideDuration={2500} 
          onClose={handleSnackbarClose} 
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}

export default ProductDetails;