import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Button, Rating, Chip } from '@mui/material';
import { ShoppingCart, ArrowBack } from '@mui/icons-material';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div className="p-20 text-center">Product not found</div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} className="mb-8 text-gray-600 hover:text-indigo-600">
                Back to browsing
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                {/* Image Section */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 p-8 flex items-center justify-center bg-gray-50">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-[500px] w-full object-contain mix-blend-multiply hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Details Section */}
                <div>
                    <div className="mb-4">
                        <Chip label={product.category} color="primary" variant="outlined" size="small" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>

                    <div className="flex items-center mb-6 gap-4">
                        <div className="flex items-center text-amber-400">
                            <Rating value={product.rating} readOnly precision={0.1} />
                            <span className="ml-2 text-gray-500 text-sm">({product.rating} / 5)</span>
                        </div>
                        <div className="h-6 w-px bg-gray-200"></div>
                        <span className="text-green-600 font-medium text-sm">In Stock</span>
                    </div>

                    <div className="text-3xl font-bold text-gray-900 mb-8">
                        ${product.price.toFixed(2)}
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed mb-10">
                        {product.description}
                    </p>

                    <div className="flex gap-4">
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<ShoppingCart />}
                            onClick={handleAddToCart}
                            sx={{
                                py: 2,
                                px: 5,
                                borderRadius: 3,
                                backgroundColor: '#4f46e5',
                                '&:hover': {
                                    backgroundColor: '#4338ca',
                                    boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.3)'
                                }
                            }}
                        >
                            Add to Cart
                        </Button>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-100 grid grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Free Delivery</h4>
                            <p className="text-sm text-gray-500">Free shipping on all orders over $50</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Returns</h4>
                            <p className="text-sm text-gray-500">30-day money-back guarantee</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
