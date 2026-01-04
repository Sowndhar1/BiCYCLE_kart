import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton, Badge, InputBase, Button, Menu, MenuItem, Drawer, List, ListItem, ListItemText, Chip, Divider, Avatar } from '@mui/material';
import { ShoppingCart, Menu as MenuIcon, AccountCircle, Search, ExpandMore, LocalShipping, Security, Support, Person, Settings, Logout, DirectionsBike } from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const SearchBar = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'rgba(255,255,255,0.95)', // More solid white
  border: '2px solid #4caf50', // Add green border for focus
  boxShadow: '0 2px 8px rgba(76,175,80,0.10)',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,1)',
    borderColor: '#2196f3',
  },
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: '#222', // Darker text
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

const navLinks = [
  { label: 'Home', path: '/home' },
  { label: 'Categories', path: '/categories' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const brands = [
  { name: 'Hero Cycles', color: '#e74c3c', path: '/categories?brand=Hero Cycles' },
  { name: 'Atlas Cycles', color: '#1976d2', path: '/categories?brand=Atlas Cycles' },
  { name: 'Hercules', color: '#ff9800', path: '/categories?brand=Hercules' },
  { name: 'BSA Cycles', color: '#43a047', path: '/categories?brand=BSA Cycles' },
  { name: 'Avon Cycles', color: '#8d6e63', path: '/categories?brand=Avon Cycles' },
  { name: 'Firefox Bikes', color: '#3498db', path: '/categories?brand=Firefox Bikes' },
  { name: 'Mach City', color: '#607d8b', path: '/categories?brand=Mach City' },
];

const categories = [
  { name: 'E-Cycles', icon: '⚡', path: '/categories?category=E-Cycles' },
  { name: 'Mountain', icon: '🚵‍♂️', path: '/categories?category=Mountain' },
  { name: 'City', icon: '🚲', path: '/categories?category=City' },
  { name: 'Kids', icon: '🚴‍♀️', path: '/categories?category=Kids' },
  { name: 'Accessories', icon: '🛠️', path: '/categories?category=Accessories' },
];

function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [brandsAnchorEl, setBrandsAnchorEl] = React.useState(null);
  const [categoriesAnchorEl, setCategoriesAnchorEl] = React.useState(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();
  const { user, logout } = useUser();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleBrandsMenu = (event) => {
    setBrandsAnchorEl(event.currentTarget);
  };
  const handleBrandsClose = () => {
    setBrandsAnchorEl(null);
  };
  const handleCategoriesMenu = (event) => {
    setCategoriesAnchorEl(event.currentTarget);
  };
  const handleCategoriesClose = () => {
    setCategoriesAnchorEl(null);
  };
  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
    }
  };

  React.useEffect(() => {
    // Clear search bar when route changes
    setSearch('');
  }, [location.pathname]);

  return (
    <>
      {/* Main Navigation Bar */}
      <AppBar position="sticky" sx={{ 
        background: 'linear-gradient(90deg, #4f8ef7 0%, #3ad29f 100%)', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
      <Toolbar sx={{ minHeight: '48px', px: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton 
          edge="start" 
          color="inherit" 
          aria-label="menu" 
          sx={{ 
            mr: 1, 
            display: 'block',
            color: '#fff',
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
          }} 
          onClick={handleDrawerToggle}
        >
          <MenuIcon />
        </IconButton>
        
        {/* Logo */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            mr: 2,
            gap: 1,
            transition: 'all 0.3s ease',
            '&:hover': { transform: 'scale(1.02)' }
          }}
          onClick={() => navigate('/')}
        >
          <Box
            component="img"
            src="https://cdn.openart.ai/uploads/image_RI_RRZhv_1753006691440_512.webp"
            alt="logo"
            sx={{ width: 32, height: 32, borderRadius: '50%' }}
          />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              fontWeight: 700,
              letterSpacing: 0.5,
              color: '#fff',
              textShadow: '0 1px 2px rgba(0,0,0,0.5)',
              fontSize: '1.1rem'
            }}
          >
            BicycleKart
          </Typography>
        </Box>
        {/* Search Bar - MINGLED INTO NAVBAR */}
        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: 340, margin: '0 16px', display: 'flex', alignItems: 'center' }}>
          <SearchBar sx={{
            width: '100%',
            background: 'rgba(255,255,255,0.7)',
            border: '1px solid rgba(76,175,80,0.5)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            height: 38,
            display: 'flex',
            alignItems: 'center',
            transition: 'all 0.25s ease',
            '&:hover': {
              background: 'rgba(255,255,255,0.85)',
              borderColor: '#2196f3',
              boxShadow: '0 2px 8px rgba(33,150,243,0.12)'
            }
          }}>
            <SearchIconWrapper>
              <Search onClick={handleSearch} style={{ cursor: 'pointer', color: '#4caf50' }} />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search..."
              inputProps={{ 'aria-label': 'search' }}
              value={search}
              onChange={e => setSearch(e.target.value)}
              sx={{ color: '#222', '&::placeholder': { color: '#888' }, fontWeight: 500 }}
            />
          </SearchBar>
        </form>
        {/* Navigation Links */}
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center', minWidth: 0 }}>
          <Button 
            color="inherit" 
            sx={{ 
              fontWeight: 600,
              px: 2,
              py: 1,
              color: '#fff',
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-1px)'
              },
              transition: 'all 0.3s ease'
            }} 
            onClick={() => navigate('/home')}
          >
            HOME
          </Button>
          
          {/* Categories Dropdown */}
          <Button 
            color="inherit" 
            sx={{ 
              fontWeight: 600,
              px: 2,
              py: 1,
              color: '#fff',
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-1px)'
              },
              transition: 'all 0.3s ease'
            }}
            onClick={handleCategoriesMenu}
            endIcon={<ExpandMore sx={{ color: '#fff' }} />}
          >
            CATEGORIES
          </Button>
          <Menu
            anchorEl={categoriesAnchorEl}
            open={Boolean(categoriesAnchorEl)}
            onClose={handleCategoriesClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            PaperProps={{
              sx: {
                minWidth: 200,
                mt: 1,
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                borderRadius: 2
              }
            }}
          >
            {categories.map((category) => (
              <MenuItem 
                key={category.name} 
                onClick={() => { 
                  handleCategoriesClose(); 
                  navigate(category.path); 
                }}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: 'rgba(0,255,136,0.1)'
                  }
                }}
              >
                <Typography variant="h6">{category.icon}</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {category.name}
        </Typography>
              </MenuItem>
            ))}
          </Menu>

          {/* Brands Dropdown */}
          <Button 
            color="inherit" 
            sx={{ 
              fontWeight: 600,
              px: 2,
              py: 1,
              color: '#fff',
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-1px)'
              },
              transition: 'all 0.3s ease'
            }}
            onClick={handleBrandsMenu}
            endIcon={<ExpandMore sx={{ color: '#fff' }} />}
          >
            BRANDS
          </Button>
          <Menu
            anchorEl={brandsAnchorEl}
            open={Boolean(brandsAnchorEl)}
            onClose={handleBrandsClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            PaperProps={{
              sx: {
                minWidth: 200,
                mt: 1,
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                borderRadius: 2
              }
            }}
          >
            {brands.map((brand) => (
              <MenuItem 
                key={brand.name} 
                onClick={() => { 
                  handleBrandsClose(); 
                  navigate(brand.path); 
                }}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: `${brand.color}15`
                  }
                }}
              >
                <Box 
                  sx={{ 
                    width: 12, 
                    height: 12, 
                    borderRadius: '50%', 
                    backgroundColor: brand.color 
                  }} 
                />
                <Typography variant="body1" fontWeight={600}>
                  {brand.name}
                </Typography>
              </MenuItem>
            ))}
          </Menu>

          <Button 
            color="inherit" 
            sx={{ 
              fontWeight: 600,
              px: 2,
              py: 1,
              color: '#fff',
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-1px)'
              },
              transition: 'all 0.3s ease'
            }} 
            onClick={() => navigate('/about')}
          >
            ABOUT
          </Button>
          <Button 
            color="inherit" 
            sx={{ 
              fontWeight: 600,
              px: 2,
              py: 1,
              color: '#fff',
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-1px)'
              },
              transition: 'all 0.3s ease'
            }} 
            onClick={() => navigate('/contact')}
          >
            CONTACT
          </Button>
          {/* Admin link visible only for admin users */}
          {user && user.isAdmin && (
            <Button
              color="inherit"
              sx={{
                fontWeight: 600,
                px: 2,
                py: 1,
                color: '#fff',
                textTransform: 'none',
                fontSize: '0.9rem',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.3s ease'
              }}
              onClick={() => navigate('/admin')}
            >
              ADMIN
            </Button>
          )}
        </Box>

        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {/* Cart Icon */}
          <IconButton 
            color="inherit" 
            onClick={() => navigate('/cart')}
            sx={{
              color: '#fff',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            <Badge badgeContent={cart.reduce((sum, item) => sum + item.qty, 0)} color="error">
              <ShoppingCart sx={{ color: '#fff' }} />
            </Badge>
          </IconButton>
          
          {/* Login Button */}
          <Button 
            color="inherit" 
            onClick={handleMenu}
            sx={{
              color: '#fff',
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            {user ? (
              <Avatar 
                sx={{ 
                  width: 24, 
                  height: 24, 
                  bgcolor: '#4caf50',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  mr: 1
                }}
              >
                {user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
              </Avatar>
            ) : null}
            {user ? user.firstName : 'LOGIN'}
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            PaperProps={{
              sx: {
                minWidth: 200,
                mt: 1,
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                borderRadius: 2
              }
            }}
          >
            {user ? (
              [
                <MenuItem key="profile" onClick={() => { handleClose(); navigate('/profile'); }} sx={{ py: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Person sx={{ color: '#4CAF50' }} />
                    <Box>
                      <Typography variant="body1" fontWeight={600}>Profile</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {user.firstName} {user.lastName}
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>,
                <MenuItem key="settings" onClick={() => { handleClose(); navigate('/settings'); }} sx={{ py: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Settings sx={{ color: '#4CAF50' }} />
                    <Typography variant="body1" fontWeight={600}>Settings</Typography>
                  </Box>
                </MenuItem>,
                <Divider key="divider" />,
                <MenuItem key="logout" onClick={() => { handleClose(); logout(); navigate('/login'); }} sx={{ py: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Logout sx={{ color: '#f44336' }} />
                    <Typography variant="body1" color="error" fontWeight={600}>Logout</Typography>
                  </Box>
                </MenuItem>
              ]
            ) : (
              [
                <MenuItem key="login" onClick={() => { handleClose(); navigate('/login'); }} sx={{ py: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Person sx={{ color: '#4CAF50' }} />
                    <Typography variant="body1" fontWeight={600}>Login</Typography>
                  </Box>
                </MenuItem>,
                <MenuItem key="signup" onClick={() => { handleClose(); navigate('/signup'); }} sx={{ py: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AccountCircle sx={{ color: '#4CAF50' }} />
                    <Typography variant="body1" fontWeight={600}>Sign Up</Typography>
                  </Box>
                </MenuItem>
              ]
            )}
          </Menu>
        </Box>
      </Toolbar>

      {/* Welcome Greeting Bar */}
      {/* REMOVED: The welcome greeting bar ("Welcome, Guest!" or user) has been removed as per user request. */}

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        PaperProps={{ sx: { bgcolor: 'rgba(30,30,30,0.8)', color: '#fff', backdropFilter: 'blur(8px)' } }}
        ModalProps={{
          BackdropProps: {
            sx: { backgroundColor: 'transparent' } // keep site clarity
          }
        }}
      >
        <Box sx={{ width: 280 }} role="presentation" onClick={handleDrawerToggle}>
          <Box
            sx={{
              height: 80,
              bgcolor: '#000',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              px: 2
            }}
          >
            <Box
              component="img"
              src="https://cdn.openart.ai/uploads/image_RI_RRZhv_1753006691440_512.webp"
              alt="logo"
              sx={{ width: 40, height: 40, borderRadius: '50%' }}
            />
            <Typography variant="h6" fontWeight={700} noWrap>
              BicycleKart
            </Typography>
          </Box>
          <List>
            <ListItem button onClick={() => navigate('/home')}>
              <ListItemText primary="Home" />
            </ListItem>
            <Divider />
            <ListItem>
              <ListItemText 
                primary="Categories" 
                primaryTypographyProps={{ fontWeight: 600, color: '#666' }}
              />
            </ListItem>
            {categories.map((category) => (
              <ListItem button key={category.name} onClick={() => navigate(category.path)} sx={{ pl: 4 }}>
                <ListItemText 
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6">{category.icon}</Typography>
                      <Typography>{category.name}</Typography>
                    </Box>
                  } 
                />
              </ListItem>
            ))}
            <Divider />
            <ListItem>
              <ListItemText 
                primary="Brands" 
                primaryTypographyProps={{ fontWeight: 600, color: '#666' }}
              />
            </ListItem>
            {brands.map((brand) => (
              <ListItem button key={brand.name} onClick={() => navigate(brand.path)} sx={{ pl: 4 }}>
                <ListItemText 
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box 
                        sx={{ 
                          width: 8, 
                          height: 8, 
                          borderRadius: '50%', 
                          backgroundColor: brand.color 
                        }} 
                      />
                      <Typography>{brand.name}</Typography>
                    </Box>
                  } 
                />
              </ListItem>
            ))}
            <Divider />
            <ListItem button onClick={() => navigate('/about')}>
              <ListItemText primary="About" />
            </ListItem>
            <ListItem button onClick={() => navigate('/contact')}>
              <ListItemText primary="Contact" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
    </>
  );
}

export default Navbar; 