import React from 'react';

const LogoSection = () => {
    const brands = [
        {
            name: "Apple",
            logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
        },
        {
            name: "Microsoft",
            logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
        },
        {
            name: "Google",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
        },
        {
            name: "Amazon",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
        },
        {
            name: "Nike",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
        },
        {
            name: "Adidas",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg"
        }
    ];

    return (
        <section className="py-18 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-8xl mx-auto px-6 sm:px-8 lg:px-12">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Trusted By
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900">
                        World-Class Brands
                    </h2>
                </div>

                {/* Logos Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {brands.map((brand, index) => (
                        <div
                            key={index}
                            className="group relative flex items-center justify-center p-6 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-lg"
                        >
                            <img
                                src={brand.logo}
                                alt={`${brand.name} logo`}
                                className="h-12 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900 mb-2">500+</div>
                        <div className="text-sm text-gray-600">Global Brands</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900 mb-2">50K+</div>
                        <div className="text-sm text-gray-600">Products Sold</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900 mb-2">98%</div>
                        <div className="text-sm text-gray-600">Customer Satisfaction</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900 mb-2">24/7</div>
                        <div className="text-sm text-gray-600">Support Available</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoSection;