import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowForward } from '@mui/icons-material';

const Home = () => {
    const featuredProducts = products.slice(0, 4);

    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative bg-[#0f172a] overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 flex items-center">
                    <div className="max-w-2xl text-white">
                        <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/20 border border-indigo-500/50 text-indigo-300 text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
                            New Collection 2025
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                            Elevate Your <br />
                            <span className="text-indigo-400">Everyday Life</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
                            Discover a curated selection of premium products designed to enhance your lifestyle. Quality, style, and innovation in every item.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/shop" className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30">
                                Shop Now <ArrowForward className="ml-2" />
                            </Link>
                            <Link to="/about" className="inline-flex items-center px-8 py-4 border border-white/20 text-lg font-medium rounded-xl text-white hover:bg-white/10 transition-all backdrop-blur-sm">
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
                        <p className="text-gray-500 max-w-xl">Our top picks for you. Hand-selected for their exceptional quality and design.</p>
                    </div>
                    <Link to="/shop" className="hidden md:flex items-center text-indigo-600 font-semibold hover:text-indigo-700 transition-colors group">
                        View All Products <ArrowForward className="ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className="mt-12 text-center md:hidden">
                    <Link to="/shop" className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
                        View All Products <ArrowForward className="ml-1" />
                    </Link>
                </div>
            </section>

            {/* Categories Preview (Visual Only) */}
            <section className="bg-gray-100 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Browse by Category</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Link to="/shop" className="group relative h-80 rounded-2xl overflow-hidden block">
                            <img src="https://images.unsplash.com/photo-1498049397964-b935d96f6345?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Electronics" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="text-3xl font-bold text-white tracking-wide">Electronics</h3>
                            </div>
                        </Link>
                        <Link to="/shop" className="group relative h-80 rounded-2xl overflow-hidden block">
                            <img src="https://images.unsplash.com/photo-1611485988300-b7530defb4e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Accessories" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="text-3xl font-bold text-white tracking-wide">Accessories</h3>
                            </div>
                        </Link>
                        <Link to="/shop" className="group relative h-80 rounded-2xl overflow-hidden block">
                            <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Home" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="text-3xl font-bold text-white tracking-wide">Home & Living</h3>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
