import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid } from '@mui/material';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const TestPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      console.log('TestPage API Response:', response.data); // Debug log
      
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
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    console.log('Adding to cart:', product);
  };

  const handleWishlist = (product) => {
    console.log('Wishlist:', product);
  };

  const handleProductClick = (product) => {
    console.log('Product clicked:', product);
    // Navigate to product details page
    window.location.href = `/product/${product._id || product.id}`;
  };

  if (loading) {
    return (
      <Container>
        <Typography>Loading products...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" sx={{ mb: 4, textAlign: 'center' }}>
        Product Cards Test
      </Typography>
      
      <Grid container spacing={3}>
        {Array.isArray(products) && products.slice(0, 4).map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product._id || product.id} sx={{ display: 'flex' }}>
            <ProductCard
              product={product}
              onAddToCart={handleAddToCart}
              onWishlist={handleWishlist}
              onClick={() => handleProductClick(product)}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Product Data:</Typography>
        <pre style={{ fontSize: '12px', overflow: 'auto' }}>
          {JSON.stringify(products.slice(0, 2), null, 2)}
        </pre>
      </Box>
    </Container>
  );
};

export default TestPage; 