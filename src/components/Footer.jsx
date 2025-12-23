import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
    const { user } = useAuth();

    if (user?.role === 'admin') return null;

    return (
        <footer className="bg-white border-t border-gray-100 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                E
                            </div>
                            <span className="font-bold text-xl tracking-tight text-gray-900">
                                Ekart
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm">
                            Premium e-commerce template for modern web implementation.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Shop</h3>
                        <ul className="space-y-3">
                            <li><Link to="/shop" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">All Products</Link></li>
                            <li><Link to="/shop" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">New Arrivals</Link></li>
                            <li><Link to="/shop" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">Featured</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Company</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">Contact</Link></li>
                            <li><Link to="/terms" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Account</h3>
                        <ul className="space-y-3">
                            <li><Link to="/cart" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">Cart</Link></li>
                            <li><Link to="/orders" className="text-base text-gray-500 hover:text-indigo-600 transition-colors">Orders</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-100 pt-8 flex justify-center">
                    <p className="text-base text-gray-400">
                        &copy; 2025 Ekart Template. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
