import React, { useState } from 'react';
import { products as initialProducts } from '../data/products';
import {
    Box,
    Typography,
    Tabs,
    Tab,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    IconButton,
    Chip,
    Avatar
} from '@mui/material';
import { Delete, Edit, Add, Person } from '@mui/icons-material';

const Admin = () => {
    const [tabValue, setTabValue] = useState(0);
    const [products, setProducts] = useState(initialProducts);

    // Mock Users Data
    const [users] = useState([
        { id: 1, name: "John Doe", email: "john@example.com", role: "User", status: "Active" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "Active" },
        { id: 999, name: "Admin User", email: "admin@ekart.com", role: "Admin", status: "Active" }
    ]);

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const handleDeleteProduct = (id) => {
        if (window.confirm("Are you sure you want to delete this product? (Mock Action)")) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
                <Button variant="contained" startIcon={<Add />} sx={{ borderRadius: 2, textTransform: 'none' }}>
                    Add New {tabValue === 0 ? 'Product' : 'User'}
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 font-medium">Total Sales</p>
                    <h3 className="text-3xl font-bold text-indigo-600 mt-2">$24,500</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 font-medium">Active Users</p>
                    <h3 className="text-3xl font-bold text-emerald-600 mt-2">1,234</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 font-medium">Total Products</p>
                    <h3 className="text-3xl font-bold text-amber-600 mt-2">{products.length}</h3>
                </div>
            </div>

            <Box sx={{ width: '100%' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                    <Tabs value={tabValue} onChange={handleTabChange} aria-label="admin tabs">
                        <Tab label="Product Management" />
                        <Tab label="User Management" />
                    </Tabs>
                </Box>

                {/* Products Tab */}
                <div role="tabpanel" hidden={tabValue !== 0}>
                    {tabValue === 0 && (
                        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3 }}>
                            <Table sx={{ minWidth: 650 }} aria-label="products table">
                                <TableHead sx={{ bgcolor: '#f9fafb' }}>
                                    <TableRow>
                                        <TableCell>Product</TableCell>
                                        <TableCell>Category</TableCell>
                                        <TableCell>Price</TableCell>
                                        <TableCell>Stock</TableCell>
                                        <TableCell align="right">Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {products.map((row) => (
                                        <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">
                                                <div className="flex items-center gap-3">
                                                    <img src={row.image} alt={row.name} className="w-10 h-10 rounded-lg object-cover" />
                                                    <span className="font-medium text-gray-900">{row.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{row.category}</TableCell>
                                            <TableCell>${row.price}</TableCell>
                                            <TableCell>
                                                <Chip label="In Stock" color="success" size="small" variant="outlined" />
                                            </TableCell>
                                            <TableCell align="right">
                                                <IconButton size="small" color="primary"><Edit fontSize="small" /></IconButton>
                                                <IconButton size="small" color="error" onClick={() => handleDeleteProduct(row.id)}><Delete fontSize="small" /></IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </div>

                {/* Users Tab */}
                <div role="tabpanel" hidden={tabValue !== 1}>
                    {tabValue === 1 && (
                        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3 }}>
                            <Table sx={{ minWidth: 650 }} aria-label="users table">
                                <TableHead sx={{ bgcolor: '#f9fafb' }}>
                                    <TableRow>
                                        <TableCell>User</TableCell>
                                        <TableCell>Role</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell align="right">Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">
                                                <div className="flex items-center gap-3">
                                                    <Avatar sx={{ width: 32, height: 32, bgcolor: '#4f46e5' }}><Person fontSize="small" /></Avatar>
                                                    <div>
                                                        <p className="font-medium text-gray-900">{user.name}</p>
                                                        <p className="text-xs text-gray-500">{user.email}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={user.role}
                                                    color={user.role === 'Admin' ? 'secondary' : 'default'}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Chip label={user.status} color="success" size="small" variant="outlined" />
                                            </TableCell>
                                            <TableCell align="right">
                                                <IconButton size="small" color="primary"><Edit fontSize="small" /></IconButton>
                                                <IconButton size="small" color="error"><Delete fontSize="small" /></IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </div>
            </Box>
        </div>
    );
};

export default Admin;
