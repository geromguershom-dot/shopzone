const express = require('express');
const router = express.Router();

const { register, login, getMe } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { registerRules, loginRules, handleValidationErrors } = require('../middleware/validate');

// Public routes
router.post('/register', registerRules, handleValidationErrors, register);
router.post('/login', loginRules, handleValidationErrors, login);

// Protected route
router.get('/me', authMiddleware, getMe);

module.exports = router;
