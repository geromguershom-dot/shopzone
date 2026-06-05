const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const authorise = require('../middleware/authorise');
const { orderValidationRules, handleValidationErrors } = require('../middleware/validate');
const { placeOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');

// Authenticated users
router.post('/', authMiddleware, authorise('user', 'admin'), orderValidationRules, handleValidationErrors, placeOrder);
router.get('/my-orders', authMiddleware, authorise('user', 'admin'), getMyOrders);

// Admin only
router.get('/', authMiddleware, authorise('admin'), getAllOrders);
router.patch('/:id/status', authMiddleware, authorise('admin'), updateOrderStatus);

module.exports = router;
