const express = require('express');

const router = express.Router();

const {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');

const verifyToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// GET USERS
router.get(
    '/',
    verifyToken,
    authorizeRoles('Admin', 'Manager'),
    getUsers
);

// ADD USER
router.post(
    '/',
    verifyToken,
    authorizeRoles('Admin'),
    createUser
);

// UPDATE USER
router.put(
    '/:id',
    verifyToken,
    authorizeRoles('Admin'),
    updateUser
);

// DELETE USER
router.delete(
    '/:id',
    verifyToken,
    authorizeRoles('Admin'),
    deleteUser
);

module.exports = router;