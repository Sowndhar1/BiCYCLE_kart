const User = require('../models/User');
// const bcrypt = require('bcryptjs');

const signupUser = async (req, res) => {
  try {
    const { firstName, lastName, username, email, phone, password, isAdmin } = req.body;

    // Validation
    if (!firstName || !lastName || !username || !email || !phone || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    const phoneRegex = /^\d{8,10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ message: 'Phone must be 8 to 10 digits' });
    }

    // Temporarily relaxed password validation for testing
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // For development only: store password as plain text
    // IMPORTANT: Re-enable hashing before production!
    const newUser = new User({
      firstName,
      lastName,
      username,
      email,
      phone,
      password, // plain text (development only)
      isAdmin: isAdmin || false
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });

  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const loginUser = async (req, res) => {
  try {
    const { identifier, password } = req.body; // identifier can be username or email

    if (!identifier || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Find user by username or email
    const user = await User.findOne({
      $or: [
        { username: identifier },
        { email: identifier }
      ]
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // For development only: compare plain text passwords
    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Success (token can be added here if needed)
    res.status(200).json({
      message: 'Login successful',
      user: {
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        phone: user.phone,
        isAdmin: user.isAdmin
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const updateFields = req.body;
    // Prevent password update here for security
    if (updateFields.password) delete updateFields.password;
    const user = await User.findOneAndUpdate(
      { username },
      { $set: updateFields },
      { new: true, runValidators: true, context: 'query' }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Profile updated successfully', user });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = { signupUser, loginUser, getProfile, updateProfile };
