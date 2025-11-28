import express from 'express';
import { auth, adminAuth } from '../middleware/auth.js';
import { validateProduct } from '../middleware/validation.js';
import { products, generateId } from '../data/database.js';

const router = express.Router();

// Get all products with filtering and sorting
router.get('/', (req, res) => {
  try {
    let filteredProducts = [...products];
    
    // Apply filters
    const { search, category, minPrice, maxPrice, featured, limit } = req.query;

    if (search) {
      const searchTerm = search.toLowerCase();
      filteredProducts = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );
    }

    if (category) {
      filteredProducts = filteredProducts.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (minPrice) {
      filteredProducts = filteredProducts.filter(product => 
        product.price >= parseFloat(minPrice)
      );
    }

    if (maxPrice) {
      filteredProducts = filteredProducts.filter(product => 
        product.price <= parseFloat(maxPrice)
      );
    }

    if (featured === 'true') {
      filteredProducts = filteredProducts.filter(product => product.featured);
    }

    // Apply sorting
    const { sortBy } = req.query;
    switch (sortBy) {
      case 'price-low':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
        filteredProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Apply limit
    if (limit) {
      filteredProducts = filteredProducts.slice(0, parseInt(limit));
    }

    res.json({
      products: filteredProducts,
      total: filteredProducts.length
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get single product
router.get('/:id', (req, res) => {
  try {
    const product = products.find(p => p._id === req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin routes
router.get('/admin/all', auth, adminAuth, (req, res) => {
  try {
    res.json({
      products: products,
      total: products.length
    });
  } catch (error) {
    console.error('Get admin products error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create product (admin only)
router.post('/', auth, adminAuth, validateProduct, (req, res) => {
  try {
    const newProduct = {
      _id: generateId('prod'),
      ...req.body,
      rating: 0,
      reviews: 0,
      featured: false,
      createdAt: new Date()
    };

    products.push(newProduct);

    res.status(201).json({
      message: 'Product created successfully',
      product: newProduct
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update product (admin only)
router.put('/:id', auth, adminAuth, validateProduct, (req, res) => {
  try {
    const productIndex = products.findIndex(p => p._id === req.params.id);
    
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    products[productIndex] = {
      ...products[productIndex],
      ...req.body,
      updatedAt: new Date()
    };

    res.json({
      message: 'Product updated successfully',
      product: products[productIndex]
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete product (admin only)
router.delete('/:id', auth, adminAuth, (req, res) => {
  try {
    const productIndex = products.findIndex(p => p._id === req.params.id);
    
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    products.splice(productIndex, 1);

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;