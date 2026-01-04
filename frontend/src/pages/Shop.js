import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActions, Button, CircularProgress, Chip, IconButton, Snackbar } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FilterList, ViewList, ViewModule, ShoppingCart } from '@mui/icons-material';
import ProductFilters from '../components/ProductFilters';
import { useCart } from '../context/CartContext';

function Shop() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    minRating: 0,
    priceRange: [0, 50000],
    sort: ''
  });
  
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [addedProduct, setAddedProduct] = useState(null);

  // Get category from URL params
  const urlParams = new URLSearchParams(location.search);
  const categoryFromUrl = urlParams.get('category');
  const searchFromUrl = urlParams.get('search');

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => {
        // Normalize response to array
        let productsData = [];
        if (Array.isArray(data)) {
          productsData = data;
        } else if (data && Array.isArray(data.products)) {
          productsData = data.products;
        } else if (data && data.data && Array.isArray(data.data)) {
          productsData = data.data;
        }
        setProducts(productsData);
        setFilteredProducts(productsData);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Apply category filter from URL
  useEffect(() => {
    if (categoryFromUrl && products.length > 0) {
      setFilters(prev => ({ ...prev, category: categoryFromUrl }));
      const filtered = products.filter(product => product.category === categoryFromUrl);
      setFilteredProducts(filtered);
    }
  }, [categoryFromUrl, products]);

  // Apply search filter from URL
  useEffect(() => {
    if (searchFromUrl && products.length > 0) {
      const term = searchFromUrl.toLowerCase();
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(term) ||
        (p.brand && p.brand.toLowerCase().includes(term)) ||
        (p.category && p.category.toLowerCase().includes(term))
      );
      setFilteredProducts(filtered);
    }
  }, [searchFromUrl, products]);

  const applyFilters = (newFilters) => {
    let filtered = [...products];

    // Category filter
    if (newFilters.category) {
      filtered = filtered.filter(product => product.category === newFilters.category);
    }

    // Brand filter
    if (newFilters.brand) {
      filtered = filtered.filter(product => product.brand === newFilters.brand);
    }

    // Rating filter
    if (newFilters.minRating > 0) {
      filtered = filtered.filter(product => product.rating >= newFilters.minRating);
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= newFilters.priceRange[0] && 
      product.price <= newFilters.priceRange[1]
    );

    // Sort
    if (newFilters.sort) {
      switch (newFilters.sort) {
        case 'price_asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price_desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
        default:
          break;
      }
    }

    setFilteredProducts(filtered);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.minRating > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000) count++;
    if (filters.sort) count++;
    return count;
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedProduct(product);
    setSnackbarOpen(true);
  };

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #e3f0ff 0%, #fff 100%)', minHeight: '100vh', pb: 6 }}>
      <Box maxWidth={1400} mx="auto" px={2} pt={6}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" fontWeight={800} mb={2}>
            {categoryFromUrl ? `${categoryFromUrl} Bicycles` : 'Shop All Bicycles'}
          </Typography>
          <Typography variant="h6" color="text.secondary" mb={3}>
            {categoryFromUrl 
              ? `Browse our collection of ${categoryFromUrl.toLowerCase()} bicycles`
              : 'Browse our full range of bicycles for every adventure and rider.'
            }
          </Typography>
          
          {/* Mobile Filter Toggle and View Controls */}
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                onClick={() => setShowFilters(!showFilters)}
                sx={{ display: { xs: 'flex', md: 'none' } }}
              >
                Filters {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
              </Button>
              {getActiveFiltersCount() > 0 && (
                <Chip 
                  label={`${filteredProducts.length} of ${products.length} products`}
                  color="primary"
                  variant="outlined"
                />
              )}
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                onClick={() => setViewMode('grid')}
                color={viewMode === 'grid' ? 'primary' : 'default'}
              >
                <ViewModule />
              </IconButton>
              <IconButton
                onClick={() => setViewMode('list')}
                color={viewMode === 'list' ? 'primary' : 'default'}
              >
                <ViewList />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* Main Content */}
        <Box sx={{ display: 'flex', gap: 5 }}>
          {/* Filters Sidebar */}
          <Box sx={{ 
            display: { xs: showFilters ? 'block' : 'none', md: 'block' },
            width: { xs: '100%', md: 260 },
            flexShrink: 0,
            flexGrow: 0
          }}>
            <ProductFilters
              filters={filters}
              setFilters={setFilters}
              onApplyFilters={applyFilters}
            />
          </Box>

          {/* Products Grid */}
          <Box sx={{ flex: 1 }}>
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" minHeight={400}>
                <CircularProgress />
              </Box>
            ) : error ? (
              <Typography color="error" textAlign="center">{error}</Typography>
            ) : filteredProducts.length === 0 ? (
              <Box textAlign="center" py={8}>
                <Typography variant="h6" color="text.secondary" mb={2}>
                  No products found matching your criteria
                </Typography>
                <Button 
                  variant="outlined" 
                  onClick={() => {
                    setFilters({
                      category: '',
                      brand: '',
                      minRating: 0,
                      priceRange: [0, 50000],
                      sort: ''
                    });
                    setFilteredProducts(products);
                  }}
                >
                  Clear All Filters
                </Button>
              </Box>
            ) : (
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(auto-fill, minmax(260px, 1fr))', md: 'repeat(auto-fill, minmax(300px, 1fr))' },
                gap: { xs: 2, md: 3 }
              }}>
                {Array.isArray(filteredProducts) && filteredProducts.map((bike, idx) => (
                  <motion.div 
                    key={bike._id}
                    initial={{ opacity: 0, y: 30 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    style={{ height: '100%', display: 'flex' }}
                  >
                    <Card
                      sx={{
                        width: '100%',
                        height: viewMode === 'list' ? 220 : 540,
                        borderRadius: 4,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': { 
                          transform: 'translateY(-8px)', 
                          boxShadow: '0 12px 40px rgba(0,255,136,0.15)',
                          '& .product-image': {
                            transform: 'scale(1.05)'
                          }
                        },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        bgcolor: '#fff',
                        border: '1px solid #f0f0f0',
                        overflow: 'hidden',
                      }}
                      onClick={() => navigate(`/product/${bike._id}`)}
                    >
                      <Box sx={{ 
                        width: viewMode === 'list' ? 200 : '100%', 
                        height: 260, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        bgcolor: '#f8f9fa', 
                        borderTopLeftRadius: viewMode === 'list' ? 16 : 16, 
                        borderTopRightRadius: viewMode === 'list' ? 0 : 16,
                        borderBottomLeftRadius: viewMode === 'list' ? 16 : 0,
                        p: 2,
                        position: 'relative',
                        overflow: 'visible'
                      }}>
                        <CardMedia
                          component="img"
                          className="product-image"
                          image={bike.image || 'https://placehold.co/320x220?text=No+Image'}
                          alt={bike.name}
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            transition: 'transform 0.3s ease',
                            maxWidth: '100%',
                            maxHeight: '100%'
                          }}
                          onError={e => { 
                            e.target.onerror = null; 
                            e.target.src = 'https://placehold.co/320x220?text=No+Image'; 
                          }}
                        />
                        <Box sx={{ 
                          position: 'absolute', 
                          top: 10, 
                          left: 10, 
                          bgcolor: bike.brand === 'Hero Lectro' ? '#00ff88' : '#1a1a1a', 
                          color: bike.brand === 'Hero Lectro' ? '#000' : 'white', 
                          px: 2.5, 
                          py: 0.5, 
                          borderRadius: 2, 
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          maxWidth: '90%',
                          textOverflow: 'ellipsis',
                          overflow: 'hidden',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                        }}>
                          {bike.brand}
                        </Box>
                        {bike.category === 'E-Cycles' && (
                          <Box sx={{ 
                            position: 'absolute', 
                            top: 10, 
                            right: 10, 
                            bgcolor: '#00ff88', 
                            color: '#000', 
                            px: 2, 
                            py: 0.5, 
                            borderRadius: 2, 
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5
                          }}>
                            ⚡ E-Cycle
                          </Box>
                        )}
                      </Box>
                      <CardContent sx={{ 
                        flex: 1, 
                        display: 'flex', 
                        flexDirection: 'column', 
                        justifyContent: 'flex-start', 
                        minHeight: viewMode === 'list' ? 200 : 120, 
                        p: 3 
                      }}>
                        <Typography variant="h6" fontWeight={700} gutterBottom noWrap title={bike.name} sx={{ 
                          textOverflow: 'ellipsis', 
                          overflow: 'hidden',
                          color: '#1a1a1a',
                          fontSize: '1rem',
                          lineHeight: 1.3
                        }}>
                          {bike.name}
                        </Typography>
                        <Typography color="#666" noWrap title={bike.category} sx={{ 
                          textOverflow: 'ellipsis', 
                          overflow: 'hidden',
                          fontSize: '0.9rem',
                          mb: 1
                        }}>
                          {bike.category}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="body2" color="#666" sx={{ fontSize: '0.8rem' }}>
                            ⭐ {bike.rating} ({bike.numReviews} reviews)
                          </Typography>
                        </Box>
                        <Typography variant="h5" color="#00ff88" fontWeight={700} sx={{ 
                          fontSize: '1.3rem',
                          textShadow: '0 1px 2px rgba(0,255,136,0.2)'
                        }}>
                          ₹{bike.price.toLocaleString()}
                        </Typography>
                      </CardContent>
                      <Box sx={{ flexGrow: 1 }} />
                      <CardActions sx={{ pb: 3, pt: 0, mt: 'auto', px: 3, gap: 1 }}>
                        <Button 
                          size="medium" 
                          variant="contained" 
                          sx={{ 
                            borderRadius: 2, 
                            px: 3,
                            py: 1,
                            background: 'linear-gradient(90deg, #00ff88 0%, #00ccff 100%)',
                            color: '#000',
                            fontWeight: 600,
                            '&:hover': {
                              background: 'linear-gradient(90deg, #00ccff 0%, #00ff88 100%)',
                              transform: 'translateY(-1px)',
                              boxShadow: '0 4px 12px rgba(0,255,136,0.3)'
                            },
                            transition: 'all 0.3s ease',
                            flex: 1
                          }} 
                          onClick={e => { e.stopPropagation(); navigate(`/product/${bike._id}`); }}
                        >
                          View Details
                        </Button>
                        <Button
                          size="medium"
                          variant="outlined"
                          startIcon={<ShoppingCart />}
                          sx={{
                            borderRadius: 2,
                            px: 2,
                            py: 1,
                            borderColor: '#00ff88',
                            color: '#00ff88',
                            '&:hover': {
                              borderColor: '#00ccff',
                              color: '#00ccff',
                              backgroundColor: 'rgba(0,255,136,0.1)'
                            },
                            transition: 'all 0.3s ease'
                          }}
                          onClick={(e) => handleAddToCart(e, bike)}
                        >
                          Add to Cart
                        </Button>
                      </CardActions>
                    </Card>
                  </motion.div>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Snackbar for add to cart notification */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message={`${addedProduct?.name} added to cart!`}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        sx={{
          '& .MuiSnackbarContent-root': {
            background: 'linear-gradient(90deg, #00ff88 0%, #00ccff 100%)',
            color: '#000',
            fontWeight: 600
          }
        }}
      />
    </Box>
  );
}

export default Shop; 