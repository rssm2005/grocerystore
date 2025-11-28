import jwt from 'jsonwebtoken';
import { users } from '../data/database.js';
import cookieParser from 'cookie-parser';

const JWT_SECRET = 'your-super-secret-jwt-key-change-in-production';

const auth = (req, res, next) => {
  try {
    let token = req.cookies?.token;
    
    // If no cookie token, check Authorization header
    if (!token && req.headers.authorization) {
      token = req.headers.authorization.replace('Bearer ', '');
    }

    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    console.log('Auth middleware - Token found:', !!token);
    
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('Auth middleware - Token decoded:', decoded);
    
    const user = users.find(u => u._id === decoded.userId);

    if (!user) {
      console.log('Auth middleware - User not found for ID:', decoded.userId);
      return res.status(401).json({ message: 'Invalid token.' });
    }

    console.log('Auth middleware - User found:', user.email);
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth error:', error);
    if (error.name === 'JsonWebTokenError') {
      res.status(401).json({ message: 'Invalid token format.' });
    } else if (error.name === 'TokenExpiredError') {
      res.status(401).json({ message: 'Token expired.' });
    } else {
      res.status(401).json({ message: 'Token verification failed.' });
    }
  }
};

const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
  }
  next();
};

export { auth, adminAuth, JWT_SECRET };