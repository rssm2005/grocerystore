import express from 'express';
import { auth } from '../middleware/auth.js';
import { carts, products, generateId } from '../data/database.js';

const router = express.Router();

// Get user's cart
router.get('/', auth, (req, res) => {
  try {
    let cart = carts.find(c => c.userId === req.user._id);
    
    if (!cart) {
      cart = {
        _id: generateId('cart'),
        userId: req.user._id,
        items: [],
        updatedAt: new Date()
      };
      carts.push(cart);
    }

    res.json(cart);
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Add item to cart
router.post('/add', auth, (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // Find the product
    const product = products.find(p => p._id === productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Find or create cart
    let cart = carts.find(c => c.userId === req.user._id);
    if (!cart) {
      cart = {
        _id: generateId('cart'),
        userId: req.user._id,
        items: [],
        updatedAt: new Date()
      };
      carts.push(cart);
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => item._id === productId);
    
    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        _id: product._id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image,
        category: product.category
      });
    }

    cart.updatedAt = new Date();

    res.json({
      message: 'Item added to cart',
      cart: cart
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update item quantity
router.put('/update', auth, (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    const cart = carts.find(c => c.userId === req.user._id);
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item._id === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    // Check stock
    const product = products.find(p => p._id === productId);
    if (product && product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    cart.items[itemIndex].quantity = quantity;
    cart.updatedAt = new Date();

    res.json({
      message: 'Cart updated',
      cart: cart
    });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Remove item from cart
router.delete('/remove', auth, (req, res) => {
  try {
    const { productId } = req.body;

    const cart = carts.find(c => c.userId === req.user._id);
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item._id === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    cart.items.splice(itemIndex, 1);
    cart.updatedAt = new Date();

    res.json({
      message: 'Item removed from cart',
      cart: cart
    });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Clear cart
router.delete('/clear', auth, (req, res) => {
  try {
    const cart = carts.find(c => c.userId === req.user._id);
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    cart.updatedAt = new Date();

    res.json({
      message: 'Cart cleared',
      cart: cart
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;