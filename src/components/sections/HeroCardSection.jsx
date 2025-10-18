import React, { useState } from 'react';

const HeroCardSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const cards = [
        {
            title: "British Made Pocket Knife - Oak",
            image: "https://images.hdqwalls.com/wallpapers/planets-abstract-8k-0b.jpg",
            link: "Discover Now"
        },
        {
            title: "TiChair Kimi No Isu Projectile",
            image: "https://images.hdqwalls.com/wallpapers/wave-glow-abstract-pink-5k-p5.jpg",
            link: "Discover Now"
        },
        {
            title: "Sweeper and Dustpan by Jan Kochanski",
            image: "https://images.hdqwalls.com/wallpapers/immersive-mirage-xf.jpg",
            link: "Discover Now"
        }
    ];

    return (
        <div className="bg-white w-full">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden w-full">
                <div className="w-full px-8 sm:px-12 lg:px-20 xl:px-32">
                    <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[500px]">
                        {/* Left Content */}
                        <div className="py-16 lg:py-24">
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
                                Handmade<br />
                                Hand Carved Coffee
                            </h1>

                            <p className="text-gray-600 text-lg mb-10 max-w-xl leading-relaxed">
                                As rich and unique as the coffee beans it is intended for, this little scoop will make your morning ritual a special occasion every day.
                            </p>

                            <button className="px-12 py-4 border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 uppercase tracking-wider text-sm">
                                Discover Now
                            </button>

                            {/* Carousel Indicators */}
                            <div className="flex items-center gap-3 mt-16">
                                <button
                                    className="w-3 h-3 rounded-full border-2 border-orange-500 bg-orange-500 transition-all duration-300"
                                    aria-label="Slide 1"
                                ></button>
                                <button
                                    className="w-3 h-3 rounded-full border-2 border-gray-300 bg-transparent hover:border-orange-500 transition-all duration-300"
                                    aria-label="Slide 2"
                                ></button>
                                <button
                                    className="w-3 h-3 rounded-full border-2 border-gray-300 bg-transparent hover:border-orange-500 transition-all duration-300"
                                    aria-label="Slide 3"
                                ></button>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="relative h-full min-h-[500px] lg:min-h-[650px]">
                            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-gray-50/50 z-10 lg:hidden"></div>
                            <img
                                src="https://images.hdqwalls.com/wallpapers/mesmerizing-infinity-f7.jpg"
                                alt="Handmade wooden coffee scoop"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="w-full px-8 sm:px-12 lg:px-20 xl:px-32 py-20 lg:py-32">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {cards.map((product, index) => (
                        <div
                            key={index}
                            className="group relative bg-gray-50 overflow-hidden hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Product Image */}
                            <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="p-8 space-y-4 bg-white">
                                <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                                    {product.title}
                                </h3>

                                <button className="text-gray-500 hover:text-gray-900 font-normal text-base transition-colors duration-300 flex items-center gap-2 group/link">
                                    {product.link}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default HeroCardSection