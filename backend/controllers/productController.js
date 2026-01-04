const Product = require('../models/Product');

// Get all products with advanced filtering, sorting, searching
exports.getProducts = async (req, res) => {
  try {
    const { 
      category, 
      brand, 
      minPrice, 
      maxPrice, 
      sort, 
      search, 
      page = 1, 
      limit = 12,
      isFeatured,
      isNewArrival,
      isBestSeller,
      usageType,
      ageGroup,
      inStock
    } = req.query;

    let filter = {};

    // Category filter
    if (category) filter.category = category;
    
    // Brand filter
    if (brand) filter.brand = brand;
    
    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    
    // Search filter (searches in name, description, brand, category)
    if (search) {
      filter.$text = { $search: search };
    }
    
    // Featured products
    if (isFeatured === 'true') filter.isFeatured = true;
    
    // New arrivals
    if (isNewArrival === 'true') filter.isNewArrival = true;
    
    // Best sellers
    if (isBestSeller === 'true') filter.isBestSeller = true;
    
    // Usage type filter
    if (usageType) filter.usageType = usageType;
    
    // Age group filter (for kids bikes)
    if (ageGroup) filter.ageGroup = ageGroup;
    
    // Stock filter
    if (inStock === 'true') filter.countInStock = { $gt: 0 };

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);
    
    let query = Product.find(filter);

    // Sorting
    if (sort) {
      switch (sort) {
        case 'price_asc':
          query = query.sort({ price: 1 });
          break;
        case 'price_desc':
          query = query.sort({ price: -1 });
          break;
        case 'newest':
          query = query.sort({ createdAt: -1 });
          break;
        case 'rating':
          query = query.sort({ rating: -1 });
          break;
        case 'popular':
          query = query.sort({ numReviews: -1 });
          break;
        case 'discount':
          query = query.sort({ discount: -1 });
          break;
        default:
          query = query.sort({ createdAt: -1 });
      }
    } else {
      query = query.sort({ createdAt: -1 });
    }

    // Execute query with pagination
    const products = await query.skip(skip).limit(Number(limit));
    
    // Get total count for pagination
    const total = await Product.countDocuments(filter);
    
    res.json({
      products,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        totalProducts: total,
        hasNextPage: skip + products.length < total,
        hasPrevPage: Number(page) > 1
      }
    });
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ message: 'Error fetching products', error: err.message });
  }
};

// Get single product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ message: 'Error fetching product', error: err.message });
  }
};

// Get featured products
exports.getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true }).limit(8);
    res.json(products);
  } catch (err) {
    console.error('Error fetching featured products:', err);
    res.status(500).json({ message: 'Error fetching featured products', error: err.message });
  }
};

// Get new arrivals
exports.getNewArrivals = async (req, res) => {
  try {
    const products = await Product.find({ isNewArrival: true }).limit(8);
    res.json(products);
  } catch (err) {
    console.error('Error fetching new arrivals:', err);
    res.status(500).json({ message: 'Error fetching new arrivals', error: err.message });
  }
};

// Get best sellers
exports.getBestSellers = async (req, res) => {
  try {
    const products = await Product.find({ isBestSeller: true }).limit(8);
    res.json(products);
  } catch (err) {
    console.error('Error fetching best sellers:', err);
    res.status(500).json({ message: 'Error fetching best sellers', error: err.message });
  }
};

// Get products by brand
exports.getProductsByBrand = async (req, res) => {
  try {
    const { brand } = req.params;
    const { page = 1, limit = 12 } = req.query;
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const products = await Product.find({ brand })
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Product.countDocuments({ brand });
    
    res.json({
      products,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        totalProducts: total,
        hasNextPage: skip + products.length < total,
        hasPrevPage: Number(page) > 1
      }
    });
  } catch (err) {
    console.error('Error fetching products by brand:', err);
    res.status(500).json({ message: 'Error fetching products by brand', error: err.message });
  }
};

// Get products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 12, sort } = req.query;
    
    const skip = (Number(page) - 1) * Number(limit);
    
    let query = Product.find({ category });
    
    // Sorting
    if (sort) {
      switch (sort) {
        case 'price_asc':
          query = query.sort({ price: 1 });
          break;
        case 'price_desc':
          query = query.sort({ price: -1 });
          break;
        case 'rating':
          query = query.sort({ rating: -1 });
          break;
        default:
          query = query.sort({ createdAt: -1 });
      }
    }
    
    const products = await query.skip(skip).limit(Number(limit));
    const total = await Product.countDocuments({ category });
    
    res.json({
      products,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        totalProducts: total,
        hasNextPage: skip + products.length < total,
        hasPrevPage: Number(page) > 1
      }
    });
  } catch (err) {
    console.error('Error fetching products by category:', err);
    res.status(500).json({ message: 'Error fetching products by category', error: err.message });
  }
};

// Search products
exports.searchProducts = async (req, res) => {
  try {
    const { q, page = 1, limit = 12 } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const products = await Product.find(
      { $text: { $search: q } },
      { score: { $meta: 'textScore' } }
    )
    .sort({ score: { $meta: 'textScore' } })
    .skip(skip)
    .limit(Number(limit));
    
    const total = await Product.countDocuments({ $text: { $search: q } });
    
    res.json({
      products,
      searchQuery: q,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        totalProducts: total,
        hasNextPage: skip + products.length < total,
        hasPrevPage: Number(page) > 1
      }
    });
  } catch (err) {
    console.error('Error searching products:', err);
    res.status(500).json({ message: 'Error searching products', error: err.message });
  }
};

// Get filter options (brands, categories, price ranges)
exports.getFilterOptions = async (req, res) => {
  try {
    const brands = await Product.distinct('brand');
    const categories = await Product.distinct('category');
    const usageTypes = await Product.distinct('usageType');
    const ageGroups = await Product.distinct('ageGroup');
    
    // Get price range
    const priceStats = await Product.aggregate([
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      }
    ]);
    
    res.json({
      brands,
      categories,
      usageTypes,
      ageGroups,
      priceRange: priceStats[0] || { minPrice: 0, maxPrice: 0 }
    });
  } catch (err) {
    console.error('Error fetching filter options:', err);
    res.status(500).json({ message: 'Error fetching filter options', error: err.message });
  }
};

// Add a new product
exports.addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error('Error adding product:', err);
    res.status(400).json({ message: 'Error adding product', error: err.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(400).json({ message: 'Error updating product', error: err.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ message: 'Error deleting product', error: err.message });
  }
};

// Add product review
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const productId = req.params.id;
    const userId = req.user.id; // Assuming you have user authentication
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // Check if user already reviewed
    const existingReview = product.reviews.find(review => review.userId.toString() === userId);
    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this product' });
    }
    
    // Add review
    product.reviews.push({
      userId,
      userName: req.user.firstName + ' ' + req.user.lastName,
      rating,
      comment
    });
    
    // Update average rating
    const totalRating = product.reviews.reduce((sum, review) => sum + review.rating, 0);
    product.rating = totalRating / product.reviews.length;
    product.numReviews = product.reviews.length;
    
    await product.save();
    
    res.json(product);
  } catch (err) {
    console.error('Error adding review:', err);
    res.status(500).json({ message: 'Error adding review', error: err.message });
  }
}; 