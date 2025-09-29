const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { verifyToken } = require('../middleware/auth.middleware');

// All routes require authentication
router.use(verifyToken);

router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);

// Get user stores (for store owners) - protected route
router.get('/stores', userController.getUserStores);

// Get user ratings - protected route
router.get('/ratings', userController.getUserRatings);

module.exports = router;