const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');

// Create address
router.post('/', addressController.createAddress);
// Get all addresses for a user
router.get('/user/:userId', addressController.getUserAddresses);
// Update address
router.put('/:id', addressController.updateAddress);
// Delete address
router.delete('/:id', addressController.deleteAddress);

module.exports = router; 