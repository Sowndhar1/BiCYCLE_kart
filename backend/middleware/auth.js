const User = require('../models/User');

// Simple auth middleware (for demo; replace with JWT in production)
const requireAuth = async (req, res, next) => {
  // For now, get username from header (replace with JWT in real app)
  const username = req.header('x-username');
  if (!username) return res.status(401).json({ message: 'No username provided' });
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ message: 'User not found' });
  req.user = user;
  next();
};

const requireAdmin = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

module.exports = { requireAuth, requireAdmin }; 