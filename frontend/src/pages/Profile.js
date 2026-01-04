import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  IconButton,
  Chip,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tab,
  Tabs,
  Skeleton
} from '@mui/material';
import {
  Person,
  Home,
  CreditCard,
  Settings,
  Logout,
  Edit,
  Email,
  Phone,
  LocationOn,
  Security,
  Notifications,
  Favorite,
  Star,
  ExpandMore,
  ArrowForward,
  AccountCircle,
  Payment,
  LocalShipping,
  Support,
  Add,
  Delete
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const Profile = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  
  const [activeSection, setActiveSection] = useState('profile');
  const [editMode, setEditMode] = useState({
    personal: false,
    email: false,
    mobile: false
  });
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    mobile: user?.mobile || '+919025747946',
    gender: user?.gender || 'male'
  });

  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [addressesLoading, setAddressesLoading] = useState(false);
  const [addressEdit, setAddressEdit] = useState(null); // null or address object
  const [addressForm, setAddressForm] = useState({
    fullName: '', address: '', city: '', state: '', postalCode: '', country: '', phone: ''
  });
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  // Add state for dialog modals
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(activeSection === 'orders' ? 1 : activeSection === 'addresses' ? 2 : 0);

  // Sync tab and section
  useEffect(() => {
    if (tabValue === 0) setActiveSection('profile');
    if (tabValue === 1) setActiveSection('orders');
    if (tabValue === 2) setActiveSection('addresses');
  }, [tabValue]);
  useEffect(() => {
    if (activeSection === 'profile') setTabValue(0);
    if (activeSection === 'orders') setTabValue(1);
    if (activeSection === 'addresses') setTabValue(2);
  }, [activeSection]);

  // Fetch orders
  useEffect(() => {
    if (activeSection === 'orders' && user?._id) {
      setOrdersLoading(true);
      fetch(`/api/orders/user/${user._id}`)
        .then(res => res.json())
        .then(data => setOrders(Array.isArray(data) ? data : []))
        .catch(() => setOrders([]))
        .finally(() => setOrdersLoading(false));
    }
  }, [activeSection, user]);

  // Fetch addresses
  useEffect(() => {
    if (activeSection === 'addresses' && user?._id) {
      setAddressesLoading(true);
      fetch(`/api/addresses/user/${user._id}`)
        .then(res => res.json())
        .then(data => setAddresses(Array.isArray(data) ? data : []))
        .catch(() => setAddresses([]))
        .finally(() => setAddressesLoading(false));
    }
  }, [activeSection, user]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async (section) => {
    setEditMode(prev => ({
      ...prev,
      [section]: false
    }));
    setLoading(true);
    try {
      const res = await fetch(`/api/profile/${user.username}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        // Update user context
        if (data.user) {
          // Update localStorage and context
          localStorage.setItem('user', JSON.stringify(data.user));
          // If useUser provides a login method, call it
          if (typeof window !== 'undefined' && window.dispatchEvent) {
            window.dispatchEvent(new Event('storage'));
          }
        }
        setSnackbar({ open: true, message: 'Profile updated successfully!', severity: 'success' });
      } else {
        setSnackbar({ open: true, message: data.message || 'Failed to update profile', severity: 'error' });
      }
    } catch (err) {
      setSnackbar({ open: true, message: 'Network error. Please try again.', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Sidebar click handler
  const handleSidebarClick = (section) => setActiveSection(section);

  // Address form handlers
  const openAddressForm = (address = null) => {
    setAddressEdit(address);
    setAddressForm(address || { fullName: '', address: '', city: '', state: '', postalCode: '', country: '', phone: '' });
    setAddressFormOpen(true);
  };
  const closeAddressForm = () => { setAddressFormOpen(false); setAddressEdit(null); };
  const handleAddressFormChange = (field, value) => setAddressForm(prev => ({ ...prev, [field]: value }));
  const handleAddressFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const method = addressEdit ? 'PUT' : 'POST';
      const url = addressEdit ? `/api/addresses/${addressEdit._id}` : '/api/addresses';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...addressForm, user: user._id })
      });
      if (res.ok) {
        setSnackbar({ open: true, message: addressEdit ? 'Address updated!' : 'Address added!', severity: 'success' });
        setActiveSection('addresses');
      } else {
        setSnackbar({ open: true, message: 'Failed to save address', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Network error', severity: 'error' });
    } finally {
      setLoading(false); closeAddressForm();
    }
  };
  const handleDeleteAddress = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/addresses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSnackbar({ open: true, message: 'Address deleted!', severity: 'success' });
        setActiveSection('addresses');
      } else {
        setSnackbar({ open: true, message: 'Failed to delete address', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Network error', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Sidebar items for cloning the reference UI
  const sidebarItems = [
    {
      title: 'MY ORDERS',
      icon: <Home sx={{ color: '#1976d2' }} />,
      section: 'orders',
    },
    {
      title: 'ACCOUNT SETTINGS',
      icon: <Settings sx={{ color: '#1976d2' }} />,
      children: [
        { title: 'Profile Information', section: 'profile' },
        { title: 'Manage Addresses', section: 'addresses' },
        { title: 'PAN Card Information', section: 'pan' },
      ],
    },
    {
      title: 'PAYMENTS',
      icon: <CreditCard sx={{ color: '#1976d2' }} />,
      children: [
        { title: 'Gift Cards', section: 'gift-cards', value: '₹0' },
        { title: 'Saved UPI', section: 'upi' },
        { title: 'Saved Cards', section: 'cards' },
      ],
    },
    {
      title: 'MY STUFF',
      icon: <Person sx={{ color: '#1976d2' }} />,
      children: [
        { title: 'My Coupons', section: 'coupons' },
        { title: 'My Reviews & Ratings', section: 'reviews' },
        { title: 'All Notifications', section: 'notifications' },
        { title: 'My Wishlist', section: 'wishlist' },
      ],
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff', pt: 4, pb: 6 }}>
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <MuiAlert elevation={6} variant="filled" onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity}>
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
      <Container maxWidth="md">
        {/* Top Navigation */}
        <Box sx={{ display: 'flex', gap: 4, borderBottom: '1px solid #e0e0e0', mb: 4 }}>
          {[
            { key: 'profile', label: 'MY PROFILE' },
            { key: 'addresses', label: 'MY ADDRESS BOOK' },
            { key: 'orders', label: 'MY ORDERS' }
          ].map(tab => (
            <Button
              key={tab.key}
              onClick={() => setActiveSection(tab.key)}
              disableRipple
                  sx={{ 
                    fontWeight: 700,
                px: 0,
                py: 1,
                borderRadius: 0,
                textTransform: 'uppercase',
                fontSize: 14,
                letterSpacing: 0.5,
                borderBottom: activeSection === tab.key ? '3px solid #c70c17' : '3px solid transparent',
                color: activeSection === tab.key ? '#c70c17' : '#111',
                '&:hover': { bgcolor: 'transparent', color: '#c70c17' }
              }}
            >
              {tab.label}
            </Button>
          ))}
        </Box>
        <Grid container spacing={0}>
          {/* Sidebar */}
          <Grid item xs={12} md={3} sx={{ display:'none' }}>
            <Paper elevation={0} sx={{ p: 0, borderRadius: '8px 0 0 8px', bgcolor: '#fff', minHeight: 600, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', borderRight: '1px solid #f0f0f0', width: { xs: '100%', md: 320 }, mx: 'auto' }}>
              <Box sx={{ p: 3, pb: 2, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ width: 56, height: 56, bgcolor: '#ffe082', color: '#333', fontWeight: 700, fontSize: 28 }}>
                  {user?.firstName?.charAt(0) || 'U'}
                </Avatar>
                <Box>
                  <Typography fontWeight={600} fontSize={18} color="#222">Hello,</Typography>
                  <Typography fontWeight={700} fontSize={20} color="#222">{user?.firstName || 'User'} {user?.lastName || ''}</Typography>
                </Box>
              </Box>
              <List sx={{ p: 0 }}>
                {sidebarItems.map((item, idx) => (
                  <React.Fragment key={item.title}>
                    <ListItem sx={{ py: 1.5, px: 3, fontWeight: 700, color: '#1976d2', bgcolor: 'transparent', fontSize: 15, pointerEvents: item.children ? 'none' : 'auto' }}>
                        {item.icon}
                      <Box component="span" sx={{ ml: 2 }}>{item.title}</Box>
                    </ListItem>
                    {item.children && (
                      <Box sx={{ pl: 5 }}>
                        {item.children.map(child => (
                          <ListItem 
                            key={child.section}
                            button
                            selected={activeSection === child.section}
                            onClick={() => setActiveSection(child.section)}
                            sx={{ 
                              py: 1,
                              px: 2,
                              fontWeight: activeSection === child.section ? 700 : 500,
                              color: activeSection === child.section ? '#1976d2' : '#333',
                              bgcolor: activeSection === child.section ? 'rgba(25,118,210,0.08)' : 'transparent',
                              borderRadius: 1,
                              mb: 0.5,
                              fontSize: 15,
                              '&:hover': { bgcolor: 'rgba(25,118,210,0.04)' },
                            }}
                          >
                            {child.title}
                            {child.value && (
                              <Chip label={child.value} size="small" sx={{ ml: 1, bgcolor: '#e3f2fd', color: '#1976d2', fontWeight: 700, fontSize: 13 }} />
                            )}
                          </ListItem>
                        ))}
                      </Box>
                    )}
                    {!item.children && idx < sidebarItems.length - 1 && <Divider sx={{ my: 1 }} />}
                  </React.Fragment>
                ))}
                <Divider sx={{ my: 2 }} />
                <ListItem button onClick={handleLogout} sx={{ py: 1.5, px: 3, color: '#f44336', fontWeight: 700, fontSize: 15 }}>
                  <Logout sx={{ mr: 2 }} /> Logout
                </ListItem>
              </List>
            </Paper>
          </Grid>
          {/* Main Content */}
          <Grid item xs={12} md={12}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 2, bgcolor: '#fff', minHeight: 400, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              {activeSection === 'profile' && (
                <>
                  <Typography fontWeight={700} fontSize={22} mb={3}>Personal Information <Button onClick={() => setProfileDialogOpen(true)} sx={{ ml: 2, fontWeight: 600, fontSize: 15, color: '#1976d2', textTransform: 'none' }}>Edit</Button></Typography>
                  <Grid container spacing={2} mb={2}>
                    <Grid item xs={12} sm={6}><TextField label="First Name" value={formData.firstName} fullWidth InputProps={{ readOnly: true }} /></Grid>
                    <Grid item xs={12} sm={6}><TextField label="Last Name" value={formData.lastName} fullWidth InputProps={{ readOnly: true }} /></Grid>
                  </Grid>
                  <Box mb={2}>
                    <Typography fontWeight={600} mb={1}>Your Gender</Typography>
                    <RadioGroup row value={formData.gender}>
                      <FormControlLabel value="male" control={<Radio />} label="Male" disabled />
                      <FormControlLabel value="female" control={<Radio />} label="Female" disabled />
                    </RadioGroup>
                    </Box>
                  <Typography fontWeight={700} fontSize={18} mt={4} mb={1}>Email Address <Button onClick={() => setProfileDialogOpen(true)} sx={{ ml: 2, fontWeight: 600, fontSize: 15, color: '#1976d2', textTransform: 'none' }}>Edit</Button></Typography>
                  <TextField value={formData.email} fullWidth InputProps={{ readOnly: true }} sx={{ mb: 3 }} />
                  <Typography fontWeight={700} fontSize={18} mt={2} mb={1}>Mobile Number <Button onClick={() => setProfileDialogOpen(true)} sx={{ ml: 2, fontWeight: 600, fontSize: 15, color: '#1976d2', textTransform: 'none' }}>Edit</Button></Typography>
                  <TextField value={formData.mobile} fullWidth InputProps={{ readOnly: true }} sx={{ mb: 3 }} />
                  <Typography fontWeight={700} fontSize={18} mt={4} mb={2}>FAQs</Typography>
                  <Box>
                    <Typography fontWeight={600} mb={1}>What happens when I update my email address (or mobile number)?</Typography>
                    <Typography mb={2}>Your login email id (or mobile number) changes, likewise. You'll receive all your account related communication on your updated email address (or mobile number).</Typography>
                    <Typography fontWeight={600} mb={1}>When will my Flipkart account be updated with the new email address (or mobile number)?</Typography>
                    <Typography mb={2}>It happens as soon as you confirm the verification code sent to your email (or mobile) and save the changes.</Typography>
                    <Typography fontWeight={600} mb={1}>What happens to my existing Flipkart account when I update my email address (or mobile number)?</Typography>
                    <Typography mb={2}>Updating your email address (or mobile number) doesn't invalidate your account. Your account remains fully functional. You'll continue seeing your Order history, saved information and personal details.</Typography>
                  </Box>
                  {/* Profile Edit Dialog (keep as before) */}
                  <Dialog open={profileDialogOpen} onClose={() => setProfileDialogOpen(false)} maxWidth="sm" fullWidth>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogContent>
                      <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} sm={6}><TextField label="First Name" value={formData.firstName} onChange={e => handleInputChange('firstName', e.target.value)} fullWidth /></Grid>
                        <Grid item xs={12} sm={6}><TextField label="Last Name" value={formData.lastName} onChange={e => handleInputChange('lastName', e.target.value)} fullWidth /></Grid>
                        <Grid item xs={12} sm={6}><TextField label="Email" value={formData.email} onChange={e => handleInputChange('email', e.target.value)} fullWidth /></Grid>
                        <Grid item xs={12} sm={6}><TextField label="Mobile" value={formData.mobile} onChange={e => handleInputChange('mobile', e.target.value)} fullWidth /></Grid>
                        <Grid item xs={12} sm={6}><TextField label="Gender" value={formData.gender} onChange={e => handleInputChange('gender', e.target.value)} fullWidth /></Grid>
                      </Grid>
                    </DialogContent>
                    <DialogActions>
                      <Button onClick={() => setProfileDialogOpen(false)}>Cancel</Button>
                      <Button onClick={() => { setProfileDialogOpen(false); handleSave('personal'); }} variant="contained" sx={{ bgcolor: '#4f8ef7' }} disabled={loading}>{loading ? 'Saving...' : 'Save'}</Button>
                    </DialogActions>
                  </Dialog>
                </>
              )}
              {activeSection === 'orders' && (
                <Box>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 3, color: '#333' }}>My Orders</Typography>
                  {ordersLoading ? <Skeleton variant="rectangular" width="100%" height={120} sx={{ borderRadius: 2, mb: 2 }} /> : (
                    orders.length === 0 ? <Typography>No orders found.</Typography> : (
                      orders.map(order => (
                        <Card key={order._id} sx={{ mb: 3, borderRadius: 2, boxShadow: '0 2px 12px rgba(79,142,247,0.06)' }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                              <Typography variant="h6">Order #{order._id.slice(-6).toUpperCase()}</Typography>
                              <Chip label={order.status} color={order.status === 'Delivered' ? 'success' : order.status === 'Cancelled' ? 'error' : 'primary'} size="small" />
                            </Box>
                            <Typography>Total: <b>₹{order.total}</b></Typography>
                            <Typography fontSize={14} color="text.secondary">{new Date(order.createdAt).toLocaleString()}</Typography>
                            <Divider sx={{ my: 2 }} />
                            <Typography fontWeight={600}>Items:</Typography>
                            {order.items.map(item => (
                              <Box key={item.product} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <img src={item.image} alt={item.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 4, marginRight: 12 }} />
                                <Typography>{item.name} x {item.qty} — ₹{item.price}</Typography>
                    </Box>
                            ))}
                            <Divider sx={{ my: 2 }} />
                            <Typography fontSize={14} color="text.secondary">Shipping: {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.state}, {order.shippingAddress?.postalCode}</Typography>
                          </CardContent>
                        </Card>
                      ))
                    )
                  )}
                </Box>
              )}
              {activeSection === 'addresses' && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h5" fontWeight={700} sx={{ color: '#333' }}>My Addresses</Typography>
                    <Button startIcon={<Add />} variant="contained" onClick={() => openAddressForm()} sx={{ bgcolor: '#4f8ef7' }}>Add Address</Button>
                  </Box>
                  {addressesLoading ? <Skeleton variant="rectangular" width="100%" height={120} sx={{ borderRadius: 2, mb: 2 }} /> : (
                    addresses.length === 0 ? <Typography>No addresses found.</Typography> : (
                      addresses.map(address => (
                        <Card key={address._id} sx={{ mb: 2, borderRadius: 2, boxShadow: '0 2px 12px rgba(79,142,247,0.06)' }}>
                          <CardContent>
                            <Typography fontWeight={600}>{address.fullName}</Typography>
                            <Typography>{address.address}, {address.city}, {address.state}, {address.postalCode}, {address.country}</Typography>
                            <Typography>Phone: {address.phone}</Typography>
                            <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                              <Button size="small" startIcon={<Edit />} onClick={() => openAddressForm(address)}>Edit</Button>
                              <Button size="small" color="error" startIcon={<Delete />} onClick={() => handleDeleteAddress(address._id)}>Delete</Button>
                    </Box>
                          </CardContent>
                        </Card>
                      ))
                    )
                  )}
                  {/* Address Form Dialog */}
                  <Dialog open={addressFormOpen} onClose={closeAddressForm} maxWidth="sm" fullWidth>
                    <DialogTitle>{addressEdit ? 'Edit Address' : 'Add Address'}</DialogTitle>
                    <DialogContent>
                      <form onSubmit={handleAddressFormSubmit}>
                        <Grid container spacing={2} sx={{ mt: 1 }}>
                          <Grid item xs={12}><TextField label="Full Name" value={addressForm.fullName} onChange={e => handleAddressFormChange('fullName', e.target.value)} fullWidth required /></Grid>
                          <Grid item xs={12}><TextField label="Address" value={addressForm.address} onChange={e => handleAddressFormChange('address', e.target.value)} fullWidth required /></Grid>
                          <Grid item xs={6}><TextField label="City" value={addressForm.city} onChange={e => handleAddressFormChange('city', e.target.value)} fullWidth required /></Grid>
                          <Grid item xs={6}><TextField label="State" value={addressForm.state} onChange={e => handleAddressFormChange('state', e.target.value)} fullWidth required /></Grid>
                          <Grid item xs={6}><TextField label="Postal Code" value={addressForm.postalCode} onChange={e => handleAddressFormChange('postalCode', e.target.value)} fullWidth required /></Grid>
                          <Grid item xs={6}><TextField label="Country" value={addressForm.country} onChange={e => handleAddressFormChange('country', e.target.value)} fullWidth required /></Grid>
                          <Grid item xs={12}><TextField label="Phone" value={addressForm.phone} onChange={e => handleAddressFormChange('phone', e.target.value)} fullWidth required /></Grid>
                        </Grid>
                      </form>
                    </DialogContent>
                    <DialogActions>
                      <Button onClick={closeAddressForm}>Cancel</Button>
                      <Button onClick={handleAddressFormSubmit} variant="contained" sx={{ bgcolor: '#4f8ef7' }} disabled={loading}>{loading ? 'Saving...' : 'Save'}</Button>
                    </DialogActions>
                  </Dialog>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Profile; 