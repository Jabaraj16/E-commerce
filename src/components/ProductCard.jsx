import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBagOutlined, Star } from '@mui/icons-material';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
            <div className="relative pt-[100%] overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="absolute top-0 left-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg text-gray-800 hover:bg-indigo-600 hover:text-white transition-all duration-300 transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus:outline-none z-10"
                    aria-label="Add to cart"
                >
                    <ShoppingBagOutlined />
                </button>
            </div>
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    <span>{product.category}</span>
                    <div className="flex items-center gap-1 text-amber-400">
                        <Star fontSize="inherit" />
                        <span>{product.rating}</span>
                    </div>
                </div>
                <Link to={`/product/${product.id}`} className="block mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-tight">
                        {product.name}
                    </h3>
                </Link>
                <div className="mt-auto pt-2 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    <Link
                        to={`/product/${product.id}`}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
