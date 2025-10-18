import React, { useState } from 'react';

const NewsletterSection = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = () => {
        if (email) {
            alert('Subscribed successfully!');
            setEmail('');
        }
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-2xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-light text-gray-900 mb-6 tracking-tight">
                    Get Discount Info
                </h2>

                <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                    Subscribe to the Outstock mailing list to receive updates on new arrivals, special offers and other discount information.
                </p>

                <div className="flex gap-0 max-w-lg mx-auto border border-gray-300">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email..."
                        className="flex-1 px-6 py-4 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none"
                    />

                    <button
                        onClick={handleSubmit}
                        className="px-10 py-4 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
                    >
                        Subscribe
                    </button>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;