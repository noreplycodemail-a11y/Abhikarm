import jwt from 'jsonwebtoken';
import User from '../Models/UserModel.js';
import { error, success } from '../Utils/apiResponse.js';

const EMAIL_REGEX =
  /^[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+([.-]?[a-zA-Z0-9]+)*\.[a-zA-Z]{2,10}$/;

const signToken = (user, remember = true) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing in .env file');
  }

  return jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: remember ? '7d' : '1d',
    }
  );
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  lastLoginAt: user.lastLoginAt,
  createdAt: user.createdAt,
});

/**
 * POST /api/auth/register
 */
export const registerUser = async (req, res) => {
  try {
    const { name = '', email = '', password = '', role } = req.body || {};
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanPassword = typeof password === 'string' ? password : '';

    if (cleanName.length < 2) {
      return error(res, 'Name must be at least 2 characters.', 422);
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return error(res, 'Please enter a valid email address.', 422);
    }
    if (cleanPassword.length < 6) {
      return error(res, 'Password must be at least 6 characters.', 422);
    }

    const existingUser = await User.findOne({ email: cleanEmail }).lean();
    if (existingUser) {
      return error(res, 'An account with this email already exists.', 409);
    }

    const allowedRole = role === 'editor' ? 'editor' : 'admin';
    const user = await User.create({
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
      role: allowedRole,
    });

    const token = signToken(user, true);

    return success(
      res,
      {
        token,
        user: formatUser(user),
      },
      'User registered successfully.',
      201
    );
  } catch (err) {
    console.error('registerUser error:', err.message);
    return error(res, 'Unable to register user.', 500);
  }
};

/**
 * POST /api/auth/login
 */
export const loginUser = async (req, res) => {
  try {
    const { email = '', password = '', remember = true } = req.body || {};
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const rawPassword = typeof password === 'string' ? password : '';

    if (!cleanEmail || !rawPassword.trim()) {
      return error(res, 'Please enter both email address and password.', 400);
    }

    const user = await User.findOne({ email: cleanEmail }).select('+password');
    if (!user || !user.isActive) {
      return error(res, 'Invalid email or password.', 401);
    }

    const isMatch = await user.comparePassword(rawPassword);
    if (!isMatch) {
      return error(res, 'Invalid email or password.', 401);
    }

    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });

    const token = signToken(user, Boolean(remember));

    return success(
      res,
      {
        token,
        user: formatUser(user),
      },
      'Signed in successfully.'
    );
  } catch (err) {
    console.error('loginUser error:', err.message);
    return error(res, 'Unable to sign in right now.', 500);
  }
};

/**
 * GET /api/auth/me
 */
export const getCurrentUser = async (req, res) => {
  return success(res, { user: formatUser(req.user) }, 'Authenticated user fetched.');
};

/**
 * POST /api/auth/logout
 */
export const logoutUser = async (req, res) => {
  return success(res, null, 'Logged out successfully.');
};
