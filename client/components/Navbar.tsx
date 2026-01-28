"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="bg-midnight shadow-lg shadow-hot-magenta/20 sticky top-0 z-50 border-b border-neon-blue/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-hot-magenta bg-clip-text text-transparent font-serif">
                            Baba Paridhaan
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-300 hover:text-neon-blue transition duration-300">Home</Link>
                        <Link href="/shop" className="text-gray-300 hover:text-neon-blue transition duration-300">Shop</Link>
                        <Link href="/about" className="text-gray-300 hover:text-neon-blue transition duration-300">About</Link>
                        <Link href="/contact" className="text-gray-300 hover:text-neon-blue transition duration-300">Contact</Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        <Link href="/cart" className="relative text-gray-300 hover:text-neon-blue transition duration-300">
                            <ShoppingCart className="w-6 h-6" />
                            {/* <span className="absolute -top-2 -right-2 bg-hot-magenta text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span> */}
                        </Link>

                        {user ? (
                            <div className="relative group">
                                <button className="flex items-center space-x-1 text-gray-300 hover:text-neon-blue focus:outline-none">
                                    <User className="w-6 h-6" />
                                    <span>{user.name.split(' ')[0]}</span>
                                </button>
                                <div className="absolute right-0 w-48 mt-2 py-2 bg-midnight border border-neon-blue/30 rounded shadow-xl hidden group-hover:block transition duration-200">
                                    <Link href="/profile" className="block px-4 py-2 text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Profile</Link>
                                    {user.isAdmin && (
                                        <Link href="/admin/dashboard" className="block px-4 py-2 text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Admin Dashboard</Link>
                                    )}
                                    <button onClick={logout} className="block w-full text-left px-4 py-2 text-gray-300 hover:text-hot-magenta hover:bg-hot-magenta/10">Logout</button>
                                </div>
                            </div>
                        ) : (
                            <Link href="/login" className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-neon-blue to-hot-magenta text-midnight font-semibold rounded-lg hover:shadow-lg hover:shadow-hot-magenta/50 transition duration-300">
                                <User className="w-5 h-5" />
                                <span>Login</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={toggleMenu} className="text-neon-blue hover:text-hot-magenta focus:outline-none">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-midnight/95 shadow-lg border-t border-neon-blue/20">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Home</Link>
                        <Link href="/shop" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Shop</Link>
                        <Link href="/about" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">About</Link>
                        <Link href="/contact" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Contact</Link>
                        <Link href="/cart" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Cart</Link>
                        {user ? (
                            <>
                                <Link href="/profile" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Profile</Link>
                                {user.isAdmin && (
                                    <Link href="/admin/dashboard" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-blue hover:bg-hot-magenta/10">Admin</Link>
                                )}
                                <button onClick={() => { logout(); toggleMenu(); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-hot-magenta hover:bg-hot-magenta/10">Logout</button>
                            </>
                        ) : (
                            <Link href="/login" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium bg-gradient-to-r from-neon-blue to-hot-magenta text-midnight hover:shadow-lg hover:shadow-hot-magenta/50">Login</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
