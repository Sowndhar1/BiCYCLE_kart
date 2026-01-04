import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, Typography, TextField, Button, Paper, Alert, CircularProgress, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, Person, Email, Phone, Lock, School } from '@mui/icons-material';
import axios from 'axios';
import { useUser } from '../context/UserContext';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  // Handle iframe load events
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!iframeLoaded) {
        setIframeError(true);
      }
    }, 5000); // Show fallback after 5 seconds if iframe doesn't load

    return () => clearTimeout(timer);
  }, [iframeLoaded]);

  const handleIframeLoad = () => {
    setIframeLoaded(true);
  };

  const handleIframeError = () => {
    setIframeError(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        return value.length < 2 ? 'Must be at least 2 characters' : '';
      case 'username':
        return value.length < 3 ? 'Username must be at least 3 characters' : '';
      case 'email':
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? 'Invalid email format' : '';
      case 'phone':
        const phoneRegex = /^\d{10}$/;
        return !phoneRegex.test(value) ? 'Phone must be 10 digits' : '';
      case 'password':
        const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9]).{8,}$/;
        return !passRegex.test(value) 
          ? 'Password must be 8+ chars with uppercase, number & special char' 
          : '';
      case 'confirmPassword':
        return value !== form.password ? 'Passwords do not match' : '';
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(form).forEach(key => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const { confirmPassword, ...formData } = form;
      const res = await axios.post('/api/signup', formData);

      if (res.data.message === 'User registered successfully') {
        // Use UserContext to handle login
        login(res.data.user);
        
        // Redirect to home page
        navigate('/');
      } else {
        // Show success message and redirect to login
        alert('Account created successfully! Please login.');
      navigate('/login');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      setErrors({ general: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      py: 4
    }}>
      <Box sx={{ 
        display: 'flex',
        flexDirection: { xs: 'column', lg: 'row' },
        width: '100%',
        maxWidth: 1200,
        mx: 2,
        gap: 4
      }}>
        
        {/* Left Side - 3D Model */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1, minHeight: 500 }}
        >
          <Paper elevation={24} sx={{ 
            height: '100%',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 4,
            overflow: 'hidden',
            position: 'relative'
          }}>
            <Box sx={{ 
              position: 'absolute',
              top: 20,
              left: 20,
              zIndex: 10
            }}>
              <Typography variant="h4" fontWeight={700} color="white" sx={{ mb: 1 }}>
                Join BicycleKart
              </Typography>
              <Typography variant="body1" color="rgba(255,255,255,0.8)" sx={{ maxWidth: 300 }}>
                Discover the world's finest bicycles from top brands like Hero, Firefox, Avon, and more.
              </Typography>
            </Box>
            
            <Box sx={{ 
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              {/* 3D Model iframe */}
              {!iframeError && (
                <iframe
                  src="https://my.spline.design/robotfollowcursorforlandingpage-f8lhqcyUco7KD7U2vOFB8v3X/"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: '12px',
                    opacity: iframeLoaded ? 1 : 0.3,
                    transition: 'opacity 0.5s ease'
                  }}
                  title="3D Robot Model"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={handleIframeLoad}
                  onError={handleIframeError}
                />
              )}
              
              {/* Fallback content if iframe fails to load */}
              {iframeError && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                    color: 'white',
                    zIndex: 5,
                    width: '100%',
                    padding: '2rem'
                  }}
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <Typography variant="h2" sx={{ fontSize: '4rem', mb: 2 }}>
                      🤖
                    </Typography>
                  </motion.div>
                  <Typography variant="h5" fontWeight={600} sx={{ mb: 1 }}>
                    Welcome to BicycleKart
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.8, mb: 2 }}>
                    Your journey to the perfect bicycle starts here
                  </Typography>
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    gap: 1,
                    flexWrap: 'wrap'
                  }}>
                    <Typography variant="caption" sx={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      px: 2, 
                      py: 0.5, 
                      borderRadius: 1,
                      fontSize: '0.7rem'
                    }}>
                      🚲 Multi-Brand
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      px: 2, 
                      py: 0.5, 
                      borderRadius: 1,
                      fontSize: '0.7rem'
                    }}>
                      ⚡ E-Cycles
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      px: 2, 
                      py: 0.5, 
                      borderRadius: 1,
                      fontSize: '0.7rem'
                    }}>
                      🏔️ Mountain
                    </Typography>
                  </Box>
                </motion.div>
              )}

              {/* Loading indicator */}
              {!iframeLoaded && !iframeError && (
                <Box sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 5
                }}>
                  <CircularProgress sx={{ color: 'white' }} />
                  <Typography variant="body2" color="white" sx={{ mt: 1, textAlign: 'center' }}>
                    Loading 3D Experience...
                  </Typography>
                </Box>
              )}
            </Box>
          </Paper>
        </motion.div>

        {/* Right Side - Signup Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1 }}
        >
          <Paper elevation={24} sx={{ 
            p: 4,
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h3" fontWeight={700} gutterBottom sx={{
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1
              }}>
                Create Account
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Start your cycling journey with us
              </Typography>
            </Box>

            {errors.general && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {errors.general}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              
              {/* Name Fields */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  fullWidth
          name="firstName"
                  label="First Name"
          value={form.firstName}
          onChange={handleChange}
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                  InputProps={{
                    startAdornment: <Person sx={{ mr: 1, color: 'text.secondary' }} />
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <TextField
                  fullWidth
          name="lastName"
                  label="Last Name"
          value={form.lastName}
          onChange={handleChange}
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                  InputProps={{
                    startAdornment: <Person sx={{ mr: 1, color: 'text.secondary' }} />
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Box>

              {/* Username */}
              <TextField
                fullWidth
          name="username"
                label="Username"
          value={form.username}
          onChange={handleChange}
                error={!!errors.username}
                helperText={errors.username}
                InputProps={{
                  startAdornment: <School sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              {/* Email */}
              <TextField
                fullWidth
                name="email"
                label="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                InputProps={{
                  startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              {/* Phone */}
              <TextField
                fullWidth
          name="phone"
                label="Phone Number"
          value={form.phone}
          onChange={handleChange}
                error={!!errors.phone}
                helperText={errors.phone}
                InputProps={{
                  startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              {/* Password */}
              <TextField
                fullWidth
          name="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                InputProps={{
                  startAdornment: <Lock sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  )
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              {/* Confirm Password */}
              <TextField
                fullWidth
          name="confirmPassword"
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
          value={form.confirmPassword}
          onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                InputProps={{
                  startAdornment: <Lock sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  )
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  mt: 2,
                  py: 1.5,
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  borderRadius: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #5a6fd8, #6a4190)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Create Account'
                )}
              </Button>
            </Box>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  style={{ 
                    color: '#667eea', 
                    textDecoration: 'none',
                    fontWeight: 600
                  }}
                >
                  Login here
                </Link>
              </Typography>
            </Box>
          </Paper>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Signup;
