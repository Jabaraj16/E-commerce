import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button, IconButton, TextField } from '@mui/material';
import { Add, Remove, Delete, ArrowBack } from '@mui/icons-material';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">🛒</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <Link to="/shop">
                    <Button variant="contained" size="large" sx={{ borderRadius: 3, textTransform: 'none', px: 4 }}>
                        Start Shopping
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-12">Shopping Cart</h1>

            <div className="lg:grid lg:grid-cols-12 lg:gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-8">
                    <div className="space-y-6">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover object-center"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col">
                                    <div>
                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                            <h3>
                                                <Link to={`/product/${item.id}`} className="hover:text-indigo-600 transition-colors">
                                                    {item.name}
                                                </Link>
                                            </h3>
                                            <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                                    </div>
                                    <div className="flex flex-1 items-end justify-between text-sm">
                                        <div className="flex items-center border border-gray-200 rounded-lg">
                                            <IconButton
                                                size="small"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                <Remove fontSize="small" />
                                            </IconButton>
                                            <span className="px-2 font-medium text-gray-900">{item.quantity}</span>
                                            <IconButton
                                                size="small"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                <Add fontSize="small" />
                                            </IconButton>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeFromCart(item.id)}
                                            className="font-medium text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
                                        >
                                            <Delete fontSize="small" />
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-4 mt-10 lg:mt-0">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
                        <div className="flow-root">
                            <dl className="-my-4 text-sm divide-y divide-gray-100">
                                <div className="flex items-center justify-between py-4">
                                    <dt className="text-gray-600">Subtotal</dt>
                                    <dd className="font-medium text-gray-900">${cartTotal.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between py-4">
                                    <dt className="text-gray-600">Shipping</dt>
                                    <dd className="font-medium text-gray-900">Free</dd>
                                </div>
                                <div className="flex items-center justify-between py-4">
                                    <dt className="text-gray-600">Tax Estimate (8%)</dt>
                                    <dd className="font-medium text-gray-900">${(cartTotal * 0.08).toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between py-4 border-t border-gray-200">
                                    <dt className="text-base font-bold text-gray-900">Order Total</dt>
                                    <dd className="text-base font-bold text-indigo-600">${(cartTotal * 1.08).toFixed(2)}</dd>
                                </div>
                            </dl>
                        </div>
                        <div className="mt-8">
                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                onClick={() => navigate('/checkout')}
                                sx={{
                                    py: 2,
                                    borderRadius: 3,
                                    backgroundColor: '#4f46e5',
                                    fontWeight: 'bold',
                                    '&:hover': {
                                        backgroundColor: '#4338ca',
                                        boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.3)'
                                    }
                                }}
                            >
                                Checkout
                            </Button>
                        </div>
                        <div className="mt-6 text-center text-sm text-gray-500">
                            <p>
                                or{' '}
                                <Link to="/shop" className="font-medium text-indigo-600 hover:text-indigo-500">
                                    Continue Shopping
                                    <span aria-hidden="true"> &rarr;</span>
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
