import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Badge, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, useMediaQuery } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '@mui/material/styles';
import { Menu, MenuItem as MuiMenuItem, Avatar, Divider } from '@mui/material';
import { AccountCircle, Logout, PersonAdd } from '@mui/icons-material';

const Navbar = () => {
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Orders', path: '/orders' },
        { name: 'About', path: '/about' },
    ];

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        handleClose();
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to={user?.role === 'admin' ? "/admin" : "/"} className="flex-shrink-0 flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                            E
                        </div>
                        <span className="font-bold text-xl tracking-tight text-gray-900 group-hover:text-indigo-600 transition-colors">
                            Ekart
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {user?.role === 'admin' ? (
                            <Link
                                to="/admin"
                                className={`text-sm font-medium transition-colors duration-200 ${isActive('/admin') ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'
                                    }`}
                            >
                                Dashboard
                            </Link>
                        ) : (
                            navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-sm font-medium transition-colors duration-200 ${isActive(link.path) ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        {(!user || user.role !== 'admin') && (
                            <Link to="/cart">
                                <IconButton aria-label="cart">
                                    <Badge badgeContent={cartCount} color="primary" sx={{ '& .MuiBadge-badge': { backgroundColor: '#4f46e5' } }}>
                                        <ShoppingCartIcon className="text-gray-700 hover:text-indigo-600 transition-colors" />
                                    </Badge>
                                </IconButton>
                            </Link>
                        )}

                        {user ? (
                            <div>
                                <IconButton
                                    size="medium"
                                    aria-label="account of current user"
                                    aria-controls="menu-appbar"
                                    aria-haspopup="true"
                                    onClick={handleMenu}
                                    color="inherit"
                                >
                                    <Avatar
                                        alt={user.name}
                                        src={user.avatar}
                                        sx={{ width: 32, height: 32, border: '2px solid #e0e7ff' }}
                                    />
                                </IconButton>
                                <Menu
                                    id="menu-appbar"
                                    anchorEl={anchorEl}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'right',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    open={Boolean(anchorEl)}
                                    onClose={handleClose}
                                    PaperProps={{
                                        elevation: 0,
                                        sx: {
                                            overflow: 'visible',
                                            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
                                            mt: 1.5,
                                            borderRadius: 3,
                                            minWidth: 200,
                                            '& .MuiAvatar-root': {
                                                width: 32,
                                                height: 32,
                                                ml: -0.5,
                                                mr: 1,
                                            },
                                            '&:before': {
                                                content: '""',
                                                display: 'block',
                                                position: 'absolute',
                                                top: 0,
                                                right: 14,
                                                width: 10,
                                                height: 10,
                                                bgcolor: 'background.paper',
                                                transform: 'translateY(-50%) rotate(45deg)',
                                                zIndex: 0,
                                            },
                                        },
                                    }}
                                >
                                    <div className="px-4 py-3">
                                        <p className="text-sm text-gray-900 font-semibold">{user.name}</p>
                                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                    </div>
                                    {user.role === 'admin' ? (
                                        <MuiMenuItem onClick={handleClose} component={Link} to="/admin">
                                            Admin Dashboard
                                        </MuiMenuItem>
                                    ) : (
                                        <MuiMenuItem onClick={handleClose} component={Link} to="/orders">
                                            My Orders
                                        </MuiMenuItem>
                                    )}
                                    <MuiMenuItem onClick={handleLogout}>
                                        <Logout fontSize="small" className="mr-2" />
                                        Logout
                                    </MuiMenuItem>
                                </Menu>
                            </div>
                        ) : (
                            <Link to="/login" className="hidden md:block">
                                <IconButton aria-label="login" sx={{ color: '#4f46e5' }}>
                                    <AccountCircle />
                                </IconButton>
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                onClick={handleDrawerToggle}
                            >
                                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
                            </IconButton>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{
                    keepMounted: true,
                }}
                PaperProps={{
                    sx: { width: 280, borderRadius: '20px 0 0 20px' }
                }}
            >
                <div className="p-4">
                    <div className="flex justify-end mb-4">
                        <IconButton onClick={handleDrawerToggle}>
                            <CloseIcon />
                        </IconButton>
                    </div>
                    <List>
                        {user?.role === 'admin' ? (
                            <ListItem disablePadding>
                                <ListItemButton
                                    component={Link}
                                    to="/admin"
                                    onClick={handleDrawerToggle}
                                    selected={isActive('/admin')}
                                    sx={{
                                        borderRadius: 2,
                                        mb: 1,
                                        '&.Mui-selected': {
                                            backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                            color: '#4f46e5',
                                            '&:hover': {
                                                backgroundColor: 'rgba(79, 70, 229, 0.2)',
                                            }
                                        }
                                    }}
                                >
                                    <ListItemText primary="Dashboard" primaryTypographyProps={{ fontWeight: 500 }} />
                                </ListItemButton>
                            </ListItem>
                        ) : (
                            navLinks.map((link) => (
                                <ListItem key={link.name} disablePadding>
                                    <ListItemButton
                                        component={Link}
                                        to={link.path}
                                        onClick={handleDrawerToggle}
                                        selected={isActive(link.path)}
                                        sx={{
                                            borderRadius: 2,
                                            mb: 1,
                                            '&.Mui-selected': {
                                                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                                color: '#4f46e5',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(79, 70, 229, 0.2)',
                                                }
                                            }
                                        }}
                                    >
                                        <ListItemText primary={link.name} primaryTypographyProps={{ fontWeight: 500 }} />
                                    </ListItemButton>
                                </ListItem>
                            ))
                        )}
                        {!user && (
                            <ListItem disablePadding>
                                <ListItemButton
                                    component={Link}
                                    to="/login"
                                    onClick={handleDrawerToggle}
                                    sx={{ borderRadius: 2, mb: 1, color: '#4f46e5' }}
                                >
                                    <ListItemText primary="Login / Register" primaryTypographyProps={{ fontWeight: 600 }} />
                                </ListItemButton>
                            </ListItem>
                        )}
                        {user && (
                            <ListItem disablePadding>
                                <ListItemButton
                                    onClick={() => { handleLogout(); handleDrawerToggle(); }}
                                    sx={{ borderRadius: 2, mb: 1, color: '#ef4444' }}
                                >
                                    <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 600 }} />
                                </ListItemButton>
                            </ListItem>
                        )}
                    </List>
                </div>
            </Drawer>
        </nav>
    );
};

export default Navbar;
