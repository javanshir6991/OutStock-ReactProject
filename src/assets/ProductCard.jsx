import React, { useState } from "react";
import { ShoppingBag, Heart, Star, Sparkles, Eye, X } from "lucide-react";

const ProductCard = ({ product = {} }) => {
    const [hovered, setHovered] = useState(false);
    const [liked, setLiked] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [showQuickView, setShowQuickView] = useState(false);

    // Default product data
    const defaultProduct = {
        name: "Premium Handmade Coffee Scoop",
        description: "Beautifully crafted wooden coffee scoop, perfect for your morning ritual",
        price: 29.99,
        originalPrice: 39.99,
        image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&auto=format&fit=crop",
        hoverimage: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&fit=crop",
        category: "Kitchen",
        rating: 5,
        reviews: 42,
        isNew: true,
        discount: 25,
        stock: 12
    };

    const productData = { ...defaultProduct, ...product };

    const handleAddToCart = () => {
        setIsAdding(true);
        setTimeout(() => setIsAdding(false), 600);
    };

    return (
        <>
            <div
                className="group relative bg-white rounded-3xl overflow-hidden transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* Image Container with Glass Effect */}
                <div className="relative w-full h-96 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    {/* Background Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    {/* Main Image */}
                    <img
                        src={productData.image}
                        alt={productData.name}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${hovered ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-100 blur-0'
                            }`}
                    />

                    {/* Hover Image */}
                    <img
                        src={productData.hoverimage}
                        alt={productData.name}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                            }`}
                    />

                    {/* Top Badges Row */}
                    <div className="absolute top-5 left-5 right-5 flex items-start justify-between z-10">
                        <div className="flex flex-col gap-2">
                            {productData.isNew && (
                                <span className="px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm flex items-center gap-1.5">
                                    <Sparkles className="w-3 h-3" />
                                    NEW
                                </span>
                            )}
                            {productData.discount && (
                                <span className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
                                    -{productData.discount}% OFF
                                </span>
                            )}
                        </div>

                        {/* Wishlist Button with Premium Effect */}
                        <button
                            onClick={() => setLiked(!liked)}
                            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md shadow-lg ${liked
                                    ? 'bg-red-500 text-white scale-110'
                                    : 'bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white hover:scale-110'
                                }`}
                        >
                            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''} transition-all duration-300`} />
                        </button>
                    </div>

                    {/* Quick View & Add to Cart Buttons */}
                    <div className="absolute bottom-6 left-6 right-6 z-10 flex gap-3">
                        {/* Quick View Button */}
                        <button
                            onClick={() => setShowQuickView(true)}
                            className={`flex-shrink-0 w-14 h-14 bg-white text-gray-900 rounded-2xl font-semibold flex items-center justify-center shadow-xl transition-all duration-500 hover:bg-gray-100 ${hovered
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-4 pointer-events-none'
                                }`}
                        >
                            <Eye className="w-5 h-5" />
                        </button>

                        {/* Add to Cart Button */}
                        <button
                            onClick={handleAddToCart}
                            className={`flex-1 h-14 bg-gray-900 text-white rounded-2xl font-semibold flex items-center justify-center gap-2.5 shadow-xl transition-all duration-500 ${hovered
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-4 pointer-events-none'
                                } ${isAdding ? 'scale-95 bg-green-600' : 'hover:bg-gray-800 hover:scale-[1.02]'
                                }`}
                        >
                            <ShoppingBag className={`w-5 h-5 transition-all duration-300 ${isAdding ? 'scale-125' : ''}`} />
                            <span>{isAdding ? 'Added!' : 'Add to Cart'}</span>
                        </button>
                    </div>

                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'
                        }`}></div>
                </div>

                {/* Content Section with Modern Spacing */}
                <div className="p-6">
                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < Math.floor(productData.rating)
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'fill-gray-200 text-gray-200'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                            {productData.rating}
                        </span>
                        <span className="text-sm text-gray-500">
                            ({productData.reviews})
                        </span>
                    </div>

                    {/* Category Tag */}
                    <div className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full mb-3">
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            {productData.category}
                        </span>
                    </div>

                    {/* Product Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-gray-600 transition-colors duration-300">
                        {productData.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-2">
                        {productData.description}
                    </p>

                    {/* Price Section */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-baseline gap-2">
                            {productData.originalPrice && (
                                <span className="text-base text-gray-400 line-through font-medium">
                                    ${productData.originalPrice}
                                </span>
                            )}
                            <span className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                ${productData.price}
                            </span>
                        </div>

                        {/* Stock Indicator */}
                        {productData.stock && (
                            <div className="flex items-center gap-1.5">
                                <div className={`w-2 h-2 rounded-full ${productData.stock > 10 ? 'bg-green-500' : 'bg-orange-500'
                                    } animate-pulse`}></div>
                                <span className="text-xs font-medium text-gray-600">
                                    {productData.stock > 10 ? 'In Stock' : `Only ${productData.stock} left`}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Shine Effect on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-all duration-1000 pointer-events-none ${hovered ? 'translate-x-full' : '-translate-x-full'
                    }`}></div>

                {/* Border Glow Effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
                        padding: '2px',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude'
                    }}
                ></div>
            </div>

            {/* Quick View Modal */}
            {showQuickView && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setShowQuickView(false)}
                >
                    <div
                        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setShowQuickView(false)}
                            className="absolute top-6 right-6 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="grid md:grid-cols-2 gap-8 p-8">
                            {/* Product Image */}
                            <div className="relative">
                                <img
                                    src={productData.hoverimage}
                                    alt={productData.name}
                                    className="w-full h-96 object-cover rounded-2xl"
                                />
                                {productData.isNew && (
                                    <span className="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5">
                                        <Sparkles className="w-3 h-3" />
                                        NEW
                                    </span>
                                )}
                            </div>

                            {/* Product Details */}
                            <div className="flex flex-col">
                                {/* Category */}
                                <div className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full mb-4 self-start">
                                    <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                        {productData.category}
                                    </span>
                                </div>

                                {/* Title */}
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                    {productData.name}
                                </h2>

                                {/* Rating */}
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="flex items-center gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-5 h-5 ${i < Math.floor(productData.rating)
                                                        ? 'fill-amber-400 text-amber-400'
                                                        : 'fill-gray-200 text-gray-200'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-lg font-medium text-gray-900">
                                        {productData.rating}
                                    </span>
                                    <span className="text-gray-500">
                                        ({productData.reviews} reviews)
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {productData.description}
                                </p>

                                {/* Price */}
                                <div className="flex items-baseline gap-3 mb-6">
                                    {productData.originalPrice && (
                                        <span className="text-xl text-gray-400 line-through font-medium">
                                            ${productData.originalPrice}
                                        </span>
                                    )}
                                    <span className="text-4xl font-bold text-gray-900">
                                        ${productData.price}
                                    </span>
                                    {productData.discount && (
                                        <span className="px-3 py-1 bg-red-100 text-red-600 text-sm font-bold rounded-full">
                                            Save {productData.discount}%
                                        </span>
                                    )}
                                </div>

                                {/* Stock Status */}
                                {productData.stock && (
                                    <div className="flex items-center gap-2 mb-6 p-4 bg-gray-50 rounded-xl">
                                        <div className={`w-3 h-3 rounded-full ${productData.stock > 10 ? 'bg-green-500' : 'bg-orange-500'
                                            } animate-pulse`}></div>
                                        <span className="font-medium text-gray-900">
                                            {productData.stock > 10 ? 'In Stock' : `Only ${productData.stock} left in stock`}
                                        </span>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex gap-3 mt-auto">
                                    <button
                                        onClick={() => setLiked(!liked)}
                                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${liked
                                                ? 'bg-red-500 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-red-500 hover:text-white'
                                            }`}
                                    >
                                        <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
                                    </button>
                                    <button
                                        onClick={handleAddToCart}
                                        className={`flex-1 h-14 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 ${isAdding
                                                ? 'bg-green-600 text-white'
                                                : 'bg-gray-900 text-white hover:bg-gray-800'
                                            }`}
                                    >
                                        <ShoppingBag className="w-5 h-5" />
                                        <span>{isAdding ? 'Added to Cart!' : 'Add to Cart'}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scale-in {
                    from { 
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to { 
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.2s ease-out;
                }
                .animate-scale-in {
                    animation: scale-in 0.3s ease-out;
                }
            `}</style>
        </>
    );
};

export default ProductCard;