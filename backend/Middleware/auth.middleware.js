import jwt from 'jsonwebtoken';
import User from '../Models/UserModel.js';
import { error } from '../Utils/apiResponse.js';

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

    if (!token) {
      return error(res, 'Not authorized. Token is missing.', 401);
    }

    if (!process.env.JWT_SECRET) {
      return error(res, 'JWT secret is not configured on the server.', 500);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).lean();

    if (!user || !user.isActive) {
      return error(res, 'Not authorized. User account not found or inactive.', 401);
    }

    req.user = user;
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Session expired. Please sign in again.', 401);
    }
    if (err.name === 'JsonWebTokenError') {
      return error(res, 'Invalid authentication token.', 401);
    }
    console.error('Auth middleware error:', err.message);
    return error(res, 'Authentication failed.', 401);
  }
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return error(res, 'Forbidden: insufficient permissions.', 403);
    }
    return next();
  };
};
