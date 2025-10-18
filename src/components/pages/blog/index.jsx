import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';

export default function MinimalistBlogPage() {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Design', 'Technology', 'Lifestyle'];

    const blogPosts = [
        {
            id: 1,
            title: "The Art of Minimalist Design",
            excerpt: "Exploring the principles of simplicity and how less can truly be more in modern design.",
            author: "Sarah Anderson",
            date: "Oct 15, 2025",
            readTime: "5 min",
            image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&auto=format&fit=crop",
            category: "Design"
        },
        {
            id: 2,
            title: "Building Better Products",
            excerpt: "A thoughtful approach to product development that prioritizes user experience.",
            author: "James Wilson",
            date: "Oct 14, 2025",
            readTime: "4 min",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
            category: "Technology"
        },
        {
            id: 3,
            title: "Slow Living in a Fast World",
            excerpt: "Finding balance and intentionality in our daily routines and choices.",
            author: "Emily Chen",
            date: "Oct 13, 2025",
            readTime: "6 min",
            image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&auto=format&fit=crop",
            category: "Lifestyle"
        },
        {
            id: 4,
            title: "Typography Matters",
            excerpt: "How thoughtful type choices can elevate any design project.",
            author: "Michael Torres",
            date: "Oct 12, 2025",
            readTime: "5 min",
            image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop",
            category: "Design"
        },
        {
            id: 5,
            title: "The Future of Work",
            excerpt: "Reimagining how we collaborate and create in distributed teams.",
            author: "Lisa Rodriguez",
            date: "Oct 11, 2025",
            readTime: "7 min",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop",
            category: "Technology"
        },
        {
            id: 6,
            title: "Mindful Consumption",
            excerpt: "Making intentional choices about what we bring into our lives.",
            author: "David Kim",
            date: "Oct 10, 2025",
            readTime: "4 min",
            image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop",
            category: "Lifestyle"
        }
    ];

    const filteredPosts = activeCategory === 'All'
        ? blogPosts
        : blogPosts.filter(post => post.category === activeCategory);

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
                    <h1 className="text-5xl sm:text-6xl font-serif font-light text-gray-900 mb-4">
                        Stories
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl">
                        Thoughts on design, technology, and living well.
                    </p>
                </div>
            </header>

            {/* Categories */}
            <nav className="border-b border-gray-200 sticky top-0 bg-white z-40">
                <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex gap-8 py-6 overflow-x-auto">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`text-sm font-medium whitespace-nowrap pb-2 transition-all duration-300 ${activeCategory === category
                                    ? 'text-gray-900 border-b-2 border-gray-900'
                                    : 'text-gray-500 hover:text-gray-900'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Blog Posts */}
            <main className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
                <div className="space-y-24">
                    {filteredPosts.map((post, index) => (
                        <article
                            key={post.id}
                            className="group"
                        >
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                {/* Image */}
                                <div className={`relative overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                                    <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                                        <span>{post.category}</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {post.date}
                                        </span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            {post.readTime}
                                        </span>
                                    </div>

                                    <h2 className="text-3xl sm:text-4xl font-serif font-light text-gray-900 mb-4 leading-tight">
                                        {post.title}
                                    </h2>

                                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-500">{post.author}</span>

                                        <button className="flex items-center gap-2 text-sm font-medium text-gray-900 hover:gap-3 transition-all duration-300">
                                            Read Article
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Load More */}
                <div className="text-center pt-20">
                    <button className="px-8 py-3 border border-gray-900 text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-all duration-300">
                        View All Articles
                    </button>
                </div>
            </main>

            {/* Newsletter */}
            <section className="border-t border-gray-200 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
                    <div className="max-w-xl mx-auto text-center">
                        <h3 className="text-3xl font-serif font-light text-gray-900 mb-4">
                            Stay Updated
                        </h3>
                        <p className="text-gray-600 mb-8">
                            Receive new articles in your inbox every week.
                        </p>

                        <div className="flex gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
                            />
                            <button className="px-6 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}