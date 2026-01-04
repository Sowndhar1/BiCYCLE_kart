const express = require('express');
const router = express.Router();

// Import controller
const { signupUser, loginUser, getProfile, updateProfile } = require('../controllers/authController');

// @route   POST /api/signup
// @desc    Register new user
// @access  Public
router.post('/signup', signupUser);

// @route   POST /api/login
// @desc    Login user
// @access  Public
router.post('/login', loginUser);

// @route   GET /api/profile/:username
// @desc    Get user profile
// @access  Public (for now)
router.get('/profile/:username', getProfile);

// @route   PUT /api/profile/:username
// @desc    Update user profile
// @access  Public (should be protected in production)
router.put('/profile/:username', updateProfile);

// Export router
module.exports = router;
