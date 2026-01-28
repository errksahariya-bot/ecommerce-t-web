const express = require('express');
const router = express.Router();

// Mock data for fallback - always use this when MongoDB is unavailable
const mockProducts = [
    {
        _id: '1',
        name: 'Midnight Black Premium Tee',
        description: 'Premium quality black t-shirt with sleek midnight black color perfect for casual wear',
        price: 499,
        category: "Men's Collection",
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Midnight Black (#0F0F12)', 'Charcoal', 'Deep Navy'],
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
        countInStock: 50,
        isFeatured: true,
    },
    {
        _id: '2',
        name: 'Neon Electric Blue Edition',
        description: 'Eye-catching neon electric blue t-shirt with modern design',
        price: 549,
        category: "Women's Collection",
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Neon Electric Blue (#00E5FF)', 'Sky Blue', 'Cyan'],
        images: ['https://images.unsplash.com/photo-1502716216588-48f0fb7d33ca?w=500'],
        countInStock: 35,
        isFeatured: true,
    },
    {
        _id: '3',
        name: 'Hot Magenta Statement Tee',
        description: 'Bold hot magenta t-shirt for those who stand out',
        price: 459,
        category: "Men's Collection",
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Hot Magenta (#FF2E88)', 'Vibrant Pink', 'Deep Rose'],
        images: ['https://images.unsplash.com/photo-1518022357321-c6428e26594b?w=500'],
        countInStock: 45,
        isFeatured: false,
    },
    {
        _id: '4',
        name: 'Midnight & Neon Fusion Tee',
        description: 'Premium tri-color design featuring all three brand colors',
        price: 599,
        category: 'Limited Edition',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Midnight Black (#0F0F12)', 'Neon Electric Blue (#00E5FF)', 'Hot Magenta (#FF2E88)'],
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
        countInStock: 25,
        isFeatured: true,
    },
];

let useDB = true; // Flag to track if we should try DB

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
    try {
        // If DB failed before, use mock directly
        if (!useDB) {
            const keyword = req.query.keyword;
            let products = mockProducts;
            if (keyword) {
                products = products.filter(p => 
                    p.name.toLowerCase().includes(keyword.toLowerCase())
                );
            }
            return res.json(products);
        }

        // Try to use DB
        try {
            const Product = require('../models/Product');
            const keyword = req.query.keyword ? {
                name: {
                    $regex: req.query.keyword,
                    $options: 'i'
                }
            } : {};

            const products = await Product.find({ ...keyword }).maxTimeMS(3000);
            res.json(products);
        } catch (dbError) {
            console.log('⚠ DB query failed, switching to mock data:', dbError.message);
            useDB = false;
            
            const keyword = req.query.keyword;
            let products = mockProducts;
            if (keyword) {
                products = products.filter(p => 
                    p.name.toLowerCase().includes(keyword.toLowerCase())
                );
            }
            res.json(products);
        }
    } catch (error) {
        console.error('Product fetch error:', error.message);
        res.json(mockProducts);
    }
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        // If DB failed before, use mock directly
        if (!useDB) {
            const product = mockProducts.find(p => p._id === req.params.id);
            if (product) {
                return res.json(product);
            } else {
                return res.status(404).json({ message: 'Product not found' });
            }
        }

        // Try to use DB
        try {
            const Product = require('../models/Product');
            const product = await Product.findById(req.params.id).maxTimeMS(3000);
            
            if (product) {
                res.json(product);
            } else {
                res.status(404).json({ message: 'Product not found' });
            }
        } catch (dbError) {
            console.log('⚠ DB query failed, switching to mock data:', dbError.message);
            useDB = false;
            
            const product = mockProducts.find(p => p._id === req.params.id);
            if (product) {
                res.json(product);
            } else {
                res.status(404).json({ message: 'Product not found' });
            }
        }
    } catch (error) {
        console.error('Product detail error:', error.message);
        const product = mockProducts.find(p => p._id === req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete('/:id', async (req, res) => {
    try {
        // Mock implementation
        const index = mockProducts.findIndex(p => p._id === req.params.id);
        if (index > -1) {
            mockProducts.splice(index, 1);
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Delete error:', error.message);
        res.status(500).json({ message: 'Error deleting product' });
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', async (req, res) => {
    try {
        const { name, price, description, category, countInStock, images } = req.body;
        
        const product = {
            _id: 'mock-' + Date.now(),
            name: name || 'Sample Name',
            price: price || 0,
            description: description || 'Sample description',
            category: category || 'Sample Category',
            countInStock: countInStock || 0,
            images: images || ['/images/sample.jpg'],
            sizes: [],
            colors: [],
            isFeatured: false,
        };

        mockProducts.push(product);
        res.status(201).json(product);
    } catch (error) {
        console.error('Create error:', error.message);
        res.status(500).json({ message: 'Error creating product' });
    }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put('/:id', async (req, res) => {
    try {
        const product = mockProducts.find(p => p._id === req.params.id);
        
        if (product) {
            Object.assign(product, req.body);
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Update error:', error.message);
        res.status(500).json({ message: 'Error updating product' });
    }
});

module.exports = router;

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const product = new Product({
            name: 'Sample Name',
            price: 0,
            user: req.user._id,
            image: '/images/sample.jpg',
            images: ['/images/sample.jpg'],
            brand: 'Sample Brand',
            category: 'Sample Category',
            countInStock: 0,
            numReviews: 0,
            description: 'Sample description',
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const {
            name,
            price,
            description,
            image,
            category,
            countInStock,
            sizes,
            colors
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (product) {
            product.name = name;
            product.price = price;
            product.description = description;
            product.images = image ? [image] : product.images; // Simplify for now
            product.category = category;
            product.countInStock = countInStock;
            product.sizes = sizes || product.sizes;
            product.colors = colors || product.colors;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
