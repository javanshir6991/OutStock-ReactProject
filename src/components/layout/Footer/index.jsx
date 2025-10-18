import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#2a2a2a] text-gray-400 mt-10">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold text-[#c9a961] mb-6">
                            Outstock<span className="text-lg align-top">™</span>
                        </h2>

                        <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
                            Outstock is a premium Templates theme with advanced admin module. It's extremely customizable, easy to use and fully responsive and retina ready.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-400">
                                    Add: 1234 Heaven Stress, Beverly Hill, Melbourne, USA.
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                <span className="text-gray-400">
                                    Phone Number: (800) 123 456 789
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                <span className="text-gray-400">
                                    Mail: outstock@support.com
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Information Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-6 uppercase tracking-wide">
                            Information
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Careers
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Search
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Delivery Inforamtion
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Terms & Condition
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Our Services Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-6 uppercase tracking-wide">
                            Our Services
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Shipping Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Help & Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Returns & Refunds
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Online Stores
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    Terms & Conditions
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-gray-500 text-sm">
                            Copyright © <a href="#" className="text-[#c9a961] hover:underline">Outstock</a>. All rights reserved.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-4">
                            <a
                                href="#"
                                className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-white transition-colors duration-200"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-white transition-colors duration-200"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-white transition-colors duration-200"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-white transition-colors duration-200"
                                aria-label="YouTube"
                            >
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-white transition-colors duration-200"
                                aria-label="TikTok"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;