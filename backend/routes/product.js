const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

// Debug test route - should always work
router.get('/test', (req, res) => {
  res.send('Test route working');
});

// Get all products (with filters, sort, search)
router.get('/', productController.getProducts);

// Get featured products
router.get('/featured', productController.getFeaturedProducts);

// Get new arrivals
router.get('/new-arrivals', productController.getNewArrivals);

// Get best sellers
router.get('/best-sellers', productController.getBestSellers);

// Get filter options
router.get('/filters', productController.getFilterOptions);

// Search products
router.get('/search', productController.searchProducts);

// Get products by brand
router.get('/brand/:brand', productController.getProductsByBrand);

// Get products by category
router.get('/category/:category', productController.getProductsByCategory);

// Get single product
router.get('/:id', productController.getProductById);

// Add product review
router.post('/:id/reviews', productController.addReview);

// Add product (admin only)
router.post('/', requireAuth, requireAdmin, productController.addProduct);

// Update product (admin only)
router.put('/:id', requireAuth, requireAdmin, productController.updateProduct);

// Delete product (admin only)
router.delete('/:id', requireAuth, requireAdmin, productController.deleteProduct);

module.exports = router; 