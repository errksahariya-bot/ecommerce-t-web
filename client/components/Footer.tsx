"use client";

import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-midnight border-t border-neon-blue/20 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-hot-magenta bg-clip-text text-transparent font-serif mb-4 inline-block">
                            Baba Paridhaan
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Elevating Indian fashion with modern aesthetics. Premium quality t-shirts designed for comfort and style.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-neon-blue">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="/shop" className="text-gray-400 hover:text-neon-blue transition">Shop</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-neon-blue transition">About Us</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-neon-blue transition">Contact</Link></li>
                            <li><Link href="/faq" className="text-gray-400 hover:text-neon-blue transition">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-neon-blue">Customer Care</h3>
                        <ul className="space-y-2">
                            <li><Link href="/shipping" className="text-gray-400 hover:text-neon-blue transition">Shipping Policy</Link></li>
                            <li><Link href="/returns" className="text-gray-400 hover:text-neon-blue transition">Returns & Exchanges</Link></li>
                            <li><Link href="/terms" className="text-gray-400 hover:text-neon-blue transition">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="text-gray-400 hover:text-neon-blue transition">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-neon-blue">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for exclusive offers and updates.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 bg-midnight border border-neon-blue/50 text-white rounded focus:outline-none focus:border-neon-blue placeholder-gray-500"
                            />
                            <button type="button" className="px-4 py-2 bg-gradient-to-r from-neon-blue to-hot-magenta text-midnight font-semibold rounded hover:shadow-lg hover:shadow-hot-magenta/50 transition">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-neon-blue/20 mt-12 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Baba Paridhaan. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
