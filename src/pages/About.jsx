import React from 'react';

const About = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About Ekart</h1>
                <p className="text-xl text-gray-500 leading-relaxed">
                    We are dedicated to providing the best products with an exceptional shopping experience.
                    Built with modern technology and a passion for design.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                <div className="relative h-96 rounded-3xl overflow-hidden shadow-lg">
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Team working"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-600 mb-6">
                        At Ekart, we believe that shopping should be simple, enjoyable, and reliable.
                        Our team works tirelessly to curate a collection of high-quality products that enhance your daily life.
                    </p>
                    <p className="text-lg text-gray-600">
                        This template showcases the power of React, Tailwind CSS, and Material UI combined to create a
                        premium e-commerce interface.
                    </p>
                </div>
            </div>

            <div className="bg-indigo-50 rounded-3xl p-12 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">🚀</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
                        <p className="text-gray-500">We ship your orders within 24 hours.</p>
                    </div>
                    <div>
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">🛡️</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Payment</h3>
                        <p className="text-gray-500">Your transactions are always safe with us.</p>
                    </div>
                    <div>
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">💎</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Quality</h3>
                        <p className="text-gray-500">We only sell authentic and high-quality items.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
