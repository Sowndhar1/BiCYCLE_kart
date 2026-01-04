import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import AdminDashboard from './pages/AdminDashboard';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import './App.css';
import Shop from './pages/Shop';
import Categories from './pages/Categories';
import About from './pages/About';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import TestPage from './pages/TestPage';
import Checkout from './pages/Checkout';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span> {new Date().getFullYear()} BicycleKart. All rights reserved.</span>
        <span style={{ marginLeft: 16 }}>Made with passion for bikes.</span>
      </div>
    </footer>
  );
}

function AppContent() {
  const location = useLocation();
  const { user } = useUser();

  // Admin route guard
  const AdminRoute = ({ children }) => {
    return user && user.isAdmin ? children : <Navigate to="/home" />;
  };
  // Show footer only on signup, login, about, and contact pages
  const showFooter = ['/signup', '/login', '/about', '/contact'].includes(location.pathname);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        {/* Admin dashboard - protected */}
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/test" element={<TestPage />} />
      </Routes>
      {showFooter && (
        <>
          <div className="sticky-footer-spacer" />
          <Footer />
        </>
      )}
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <Router>
        <AppContent />
      </Router>
    </UserProvider>
  );
}

export default App;
