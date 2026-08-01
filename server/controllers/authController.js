import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Helper function to sign JWT
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Session valid for 30 days
  });
};

/**
 * @desc    Authenticate user & return details with JWT token
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    // 1. Check if inputs are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // 2. Validate email domain restricted to @srmist.edu.in
    const emailStr = email.trim().toLowerCase();
    const isSRMISTEmail = /^[a-zA-Z0-9._%+-]+@srmist\.edu\.in$/.test(emailStr);
    if (!isSRMISTEmail) {
      return res.status(400).json({
        success: false,
        message: 'Authentication failed: Email address must belong to the @srmist.edu.in domain',
      });
    }

    // 3. Find user in the database
    const user = await User.findOne({ email: emailStr });
    if (!user) {
      // Return generic friendly error to prevent user enumeration
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // 4. Validate password hash
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // 5. Successful authorization
    return res.status(200).json({
      success: true,
      token: generateToken(user._id, user.role),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Retrieve logged-in user profile details
 * @route   GET /api/auth/me
 * @access  Private (Requires protect middleware)
 */
export const getMe = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(404).json({
        success: false,
        message: 'User account not found',
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};
export default { loginUser, getMe };
