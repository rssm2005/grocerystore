import express from 'express';
import { auth, adminAuth } from '../middleware/auth.js';
import { orders, carts, products, generateId } from '../data/database.js';

const router = express.Router();

// Get user's orders
router.get('/', auth, (req, res) => {
  try {
    const userOrders = orders.filter(order => order.userId === req.user._id);
    
    res.json({
      orders: userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create order from cart
router.post('/create', auth, (req, res) => {
  try {
    const cart = carts.find(c => c.userId === req.user._id);
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Calculate total and validate stock
    let total = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = products.find(p => p._id === item._id);
      
      if (!product) {
        return res.status(400).json({ message: `Product ${item.name} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${item.name}` });
      }

      total += item.price * item.quantity;
      orderItems.push({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      });

      // Update product stock
      product.stock -= item.quantity;
    }

    // Create order
    const newOrder = {
      _id: generateId('order'),
      userId: req.user._id,
      items: orderItems,
      total: total,
      status: 'processing',
      shippingAddress: req.body.shippingAddress || {},
      paymentMethod: req.body.paymentMethod || 'card',
      createdAt: new Date()
    };

    orders.push(newOrder);

    // Clear cart
    cart.items = [];
    cart.updatedAt = new Date();

    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get single order
router.get('/:id', auth, (req, res) => {
  try {
    const order = orders.find(o => o._id === req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order or is admin
    if (order.userId !== req.user._id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin: Get all orders
router.get('/admin/all', auth, adminAuth, (req, res) => {
  try {
    res.json({
      orders: orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    console.error('Get admin orders error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin: Update order status
router.put('/:id/status', auth, adminAuth, (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const orderIndex = orders.findIndex(o => o._id === req.params.id);
    
    if (orderIndex === -1) {
      return res.status(404).json({ message: 'Order not found' });
    }

    orders[orderIndex].status = status;
    orders[orderIndex].updatedAt = new Date();

    res.json({
      message: 'Order status updated',
      order: orders[orderIndex]
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;