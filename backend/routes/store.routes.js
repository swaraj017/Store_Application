const express = require('express');
const router = express.Router();
const storeController = require('../controllers/store.controller');
const { verifyToken, isStoreOwner } = require('../middleware/auth.middleware');

// Public routes
router.get('/', storeController.getAllStores);
router.get('/:id', storeController.getStoreById);

// Protected routes
router.use(verifyToken);
router.post('/', isStoreOwner, storeController.createStore);
router.put('/:id', storeController.updateStore);
router.delete('/:id', storeController.deleteStore);

module.exports = router;