const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const authorise = require('../middleware/authorise');
const { productValidationRules, handleValidationErrors } = require('../middleware/validate');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProduct,
  deleteProduct,
  getStats
} = require('../controllers/productController');

// Public
router.get('/', getAllProducts);
router.get('/stats', getStats);
router.get('/:id', getProductById);

// Authenticated users
router.post('/', authMiddleware, authorise('user', 'admin'), productValidationRules, handleValidationErrors, createProduct);
router.put('/:id', authMiddleware, authorise('admin'), productValidationRules, handleValidationErrors, updateProduct);
router.patch('/:id', authMiddleware, authorise('admin', 'user'), patchProduct);
router.delete('/:id', authMiddleware, authorise('admin'), deleteProduct);

module.exports = router;
