const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, admin } = require('../middleware/authMiddleware');

// Mock orders for fallback
const mockOrders = [];

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400).json({ message: 'No order items' });
        return;
    } else {
        try {
            const order = new Order({
                orderItems,
                user: req.user._id,
                shippingAddress,
                paymentMethod,
                itemsPrice,
                taxPrice,
                shippingPrice,
                totalPrice,
            });

            const createdOrder = await order.save();
            res.status(201).json(createdOrder);
        } catch (dbError) {
            // Fallback - mock order creation
            console.log('Using mock order - DB Error:', dbError.message);
            const mockOrder = {
                _id: 'mock-order-' + Date.now(),
                orderItems,
                user: req.user._id,
                shippingAddress,
                paymentMethod,
                itemsPrice,
                taxPrice,
                shippingPrice,
                totalPrice,
                isPaid: false,
                isDelivered: false,
                createdAt: new Date(),
            };
            mockOrders.push(mockOrder);
            res.status(201).json(mockOrder);
        }
    }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        try {
            const order = await Order.findById(req.params.id).populate('user', 'name email');
            if (order) {
                res.json(order);
            } else {
                res.status(404).json({ message: 'Order not found' });
            }
        } catch (dbError) {
            // Fallback - check mock orders
            console.log('Using mock order fetch - DB Error:', dbError.message);
            const mockOrder = mockOrders.find(o => o._id === req.params.id);
            if (mockOrder) {
                res.json(mockOrder);
            } else {
                res.status(404).json({ message: 'Order not found' });
            }
        }
    } catch (error) {
        console.error('Order fetch error:', error.message);
        res.status(500).json({ message: 'Order fetch failed', error: error.message });
    }
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
router.put('/:id/pay', protect, async (req, res) => {
    try {
        try {
            const order = await Order.findById(req.params.id);

            if (order) {
                order.isPaid = true;
                order.paidAt = Date.now();
                order.paymentResult = {
                    id: req.body.id,
                    status: req.body.status,
                    update_time: req.body.update_time,
                    email_address: req.body.email_address,
                };

                const updatedOrder = await order.save();
                res.json(updatedOrder);
            } else {
                res.status(404).json({ message: 'Order not found' });
            }
        } catch (dbError) {
            // Fallback - update mock order
            console.log('Using mock order update - DB Error:', dbError.message);
            const mockOrder = mockOrders.find(o => o._id === req.params.id);
            if (mockOrder) {
                mockOrder.isPaid = true;
                mockOrder.paidAt = Date.now();
                mockOrder.paymentResult = req.body;
                res.json(mockOrder);
            } else {
                res.status(404).json({ message: 'Order not found' });
            }
        }
    } catch (error) {
        console.error('Order payment error:', error.message);
        res.status(500).json({ message: 'Order payment update failed', error: error.message });
    }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
router.get('/myorders', protect, async (req, res) => {
    try {
        try {
            const orders = await Order.find({ user: req.user._id });
            res.json(orders);
        } catch (dbError) {
            // Fallback - return mock user's orders
            console.log('Using mock user orders - DB Error:', dbError.message);
            const userOrders = mockOrders.filter(o => o.user === req.user._id);
            res.json(userOrders);
        }
    } catch (error) {
        console.error('User orders error:', error.message);
        res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
    }
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    try {
        try {
            const orders = await Order.find({}).populate('user', 'id name');
            res.json(orders);
        } catch (dbError) {
            // Fallback - return mock orders
            console.log('Using mock all orders - DB Error:', dbError.message);
            res.json(mockOrders);
        }
    } catch (error) {
        console.error('All orders error:', error.message);
        res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
    }
});

module.exports = router;
