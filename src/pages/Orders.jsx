import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Chip } from '@mui/material';

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        try {
            const storedOrders = localStorage.getItem('orders');
            if (storedOrders) {
                setOrders(JSON.parse(storedOrders));
            }
        } catch (error) {
            console.error("Failed to parse orders from local storage", error);
        }
    }, []);

    if (orders.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Order History</h1>
                <p className="text-gray-500 mb-8">You haven't placed any orders yet.</p>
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
            <h1 className="text-3xl font-extrabold text-gray-900 mb-10">Your Orders</h1>

            <div className="space-y-8">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Order Placed</p>
                                <p className="text-gray-900 font-semibold">{new Date(order.date).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Order Number</p>
                                <p className="text-gray-900 font-semibold">#{order.id}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Total Amount</p>
                                <p className="text-indigo-600 font-bold">${order.total.toFixed(2)}</p>
                            </div>
                            <div>
                                <Chip label={order.status} color="success" size="small" variant="outlined" />
                            </div>
                        </div>

                        <div className="p-6">
                            <ul className="space-y-4">
                                {order.items.map((item, index) => (
                                    <li key={index} className="flex gap-4">
                                        <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900">{item.name}</h4>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
