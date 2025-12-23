import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { TextField, Button, Grid, Radio, RadioGroup, FormControlLabel, FormControl, FormLabel } from '@mui/material';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const total = cartTotal * 1.08; // Including tax

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            // Save order to history
            const newOrder = {
                id: Math.floor(Math.random() * 100000),
                date: new Date().toISOString(),
                items: cartItems,
                total: total,
                status: 'Processing'
            };

            const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
            localStorage.setItem('orders', JSON.stringify([newOrder, ...existingOrders]));

            clearCart();
            setLoading(false);
            navigate('/orders');
        }, 1500);
    };

    if (cartItems.length === 0) {
        return <div className="p-20 text-center">Your cart is empty. Redirecting...</div>;
        // Ideally redirect or show empty
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-12 text-center">Checkout</h1>

            <form onSubmit={handleSubmit} className="lg:grid lg:grid-cols-12 lg:gap-12">
                {/* Shipping Info */}
                <div className="lg:col-span-7 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-fit mb-8 lg:mb-0">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField required label="First Name" fullWidth variant="outlined" />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField required label="Last Name" fullWidth variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField required label="Email Address" type="email" fullWidth variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField required label="Street Address" fullWidth variant="outlined" />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField required label="City" fullWidth variant="outlined" />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField required label="Zip/Postal Code" fullWidth variant="outlined" />
                        </Grid>
                    </Grid>

                    <h2 className="text-xl font-bold text-gray-900 mt-10 mb-6">Payment Method</h2>
                    <FormControl component="fieldset">
                        <RadioGroup defaultValue="card" name="payment-method">
                            <FormControlLabel value="card" control={<Radio color="primary" />} label="Credit/Debit Card" />
                            <FormControlLabel value="paypal" control={<Radio color="primary" />} label="PayPal" />
                        </RadioGroup>
                    </FormControl>

                    <div className="mt-6">
                        <TextField required label="Card Number" fullWidth variant="outlined" placeholder="0000 0000 0000 0000" />
                        <Grid container spacing={3} className="mt-2">
                            <Grid item xs={6}>
                                <TextField required label="Expiry Date" fullWidth variant="outlined" placeholder="MM/YY" />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField required label="CVV" fullWidth variant="outlined" />
                            </Grid>
                        </Grid>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-5">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                        <ul className="divide-y divide-gray-100 mb-6">
                            {cartItems.map((item) => (
                                <li key={item.id} className="py-4 flex justify-between">
                                    <div className="flex gap-4">
                                        <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900">{item.name}</h4>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <span className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="space-y-3 py-4 border-t border-gray-100">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span>${(cartTotal * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold text-gray-900 pt-4 border-t border-gray-100">
                                <span>Total</span>
                                <span className="text-indigo-600">${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                sx={{
                                    py: 2,
                                    borderRadius: 3,
                                    backgroundColor: '#4f46e5',
                                    fontWeight: 'bold',
                                    '&:hover': {
                                        backgroundColor: '#4338ca',
                                    }
                                }}
                            >
                                {loading ? 'Processing...' : 'Place Order'}
                            </Button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Checkout;
