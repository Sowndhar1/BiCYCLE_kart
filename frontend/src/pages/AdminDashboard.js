import React, { useEffect, useState } from 'react';
import { Container, Typography, Table, TableHead, TableRow, TableCell, TableBody, Paper, Button, Box, TextField } from '@mui/material';
import axios from 'axios';
import { useUser } from '../context/UserContext';

const AdminDashboard = () => {
  const { user } = useUser();
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    category: '',
    price: 0,
    images: ['']
  });

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products');
      // Handle different response shapes
      const list = res.data.products || res.data || [];
      setProducts(list);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/products/${id}`);
      setProducts(products.filter((p) => (p._id || p.id) !== id));
    } catch (err) {
      console.error('Failed to delete product', err);
    }
  };

  const handleAdd = async () => {
    try {
      const res = await axios.post('/api/products', newProduct);
      setProducts([...products, res.data]);
      setNewProduct({ name: '', brand: '', category: '', price: 0, images: [''] });
    } catch (err) {
      console.error('Failed to add product', err);
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Typography variant="h6" gutterBottom>
        Welcome, {user?.firstName}
      </Typography>

      {/* Add Product Form */}
      <Paper sx={{ p: 3, mb: 4 }} elevation={3}>
        <Typography variant="subtitle1" mb={2}>
          Add New Product
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <TextField
            label="Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          />
          <TextField
            label="Brand"
            value={newProduct.brand}
            onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
          />
          <TextField
            label="Category"
            value={newProduct.category}
            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
          />
          <TextField
            label="Price"
            type="number"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
          />
          <TextField
            label="Image URL"
            value={newProduct.images[0]}
            onChange={(e) => setNewProduct({ ...newProduct, images: [e.target.value] })}
            sx={{ flex: 1, minWidth: 200 }}
          />
          <Button variant="contained" onClick={handleAdd} sx={{ alignSelf: 'center', height: 40 }}>
            Add
          </Button>
        </Box>
      </Paper>

      {/* Products Table */}
      <Paper elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Brand</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(products) && products.map((p) => (
              <TableRow key={p._id || p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.brand}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>₹{p.price}</TableCell>
                <TableCell align="right">
                  <Button color="error" onClick={() => handleDelete(p._id || p.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default AdminDashboard; 