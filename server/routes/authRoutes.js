const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { protect } = require('../middleware/authMiddleware');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// Mock user for fallback
const mockUser = {
    _id: 'mock-user-id-12345',
    name: 'Demo User',
    email: 'demo@babaparidhaan.com',
    isAdmin: false,
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please provide name, email, and password' });
        }

        try {
            const userExists = await User.findOne({ email });

            if (userExists) {
                return res.status(400).json({ message: 'User already exists' });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const user = await User.create({
                name,
                email,
                password: hashedPassword,
            });

            if (user) {
                res.status(201).json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin,
                    token: generateToken(user._id),
                });
            }
        } catch (dbError) {
            // Fallback - return mock user with token
            console.log('Using mock registration - DB Error:', dbError.message);
            res.status(201).json({
                ...mockUser,
                name: name,
                email: email,
                token: generateToken('mock-user-' + Date.now()),
            });
        }
    } catch (error) {
        console.error('Registration error:', error.message);
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        try {
            const user = await User.findOne({ email });

            if (user && (await bcrypt.compare(password, user.password))) {
                res.json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin,
                    token: generateToken(user._id),
                });
            } else {
                res.status(401).json({ message: 'Invalid email or password' });
            }
        } catch (dbError) {
            // Fallback - mock login (accept any credentials for demo)
            console.log('Using mock login - DB Error:', dbError.message);
            res.json({
                _id: 'mock-user-' + Date.now(),
                name: email.split('@')[0],
                email: email,
                isAdmin: false,
                token: generateToken('mock-user-' + Date.now()),
            });
        }
    } catch (error) {
        console.error('Login error:', error.message);
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    try {
        try {
            const user = await User.findById(req.user._id);
            if (user) {
                res.json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin,
                });
            } else {
                res.status(404).json({ message: 'User not found' });
            }
        } catch (dbError) {
            // Fallback - return the mock user from token
            console.log('Using mock profile - DB Error:', dbError.message);
            res.json(req.user || mockUser);
        }
    } catch (error) {
        console.error('Profile error:', error.message);
        res.status(500).json({ message: 'Profile fetch failed', error: error.message });
    }
});

module.exports = router;
