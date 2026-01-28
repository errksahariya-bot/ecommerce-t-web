const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('common'));

// Database Connection
let dbConnected = false;
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✓ MongoDB Connected');
        dbConnected = true;
    })
    .catch((err) => {
        console.log('✗ MongoDB Connection Error:', err.message);
        console.log('⚠ Running with fallback data...');
        dbConnected = false;
    });

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.json({ 
        message: 'Baba Paridhaan API is running',
        mongoStatus: dbConnected ? 'Connected' : 'Disconnected (Using fallback data)',
        timestamp: new Date().toISOString()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ 
        message: 'Server error', 
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✓ Server running on port ${PORT}`);
});
