const express = require('express');

const router = express.Router();

const {
  login,
  updateProfile
} = require('../controllers/authController');

const verifyToken = require('../middleware/authMiddleware');

router.post(
  '/login',
  login
);

router.put(
  '/profile',
  verifyToken,
  updateProfile
);

module.exports = router;