"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '../../lib/api';
import { Star } from 'lucide-react';

export default function Shop() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products');
                setProducts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold font-serif text-neon-blue mb-8">Our Collection</h1>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-neon-blue"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <Link key={product._id} href={`/product/${product._id}`} className="group">
                            <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-midnight border border-neon-blue/20 group-hover:border-hot-magenta/60 transition">
                                <img
                                    src={product.images[0] || 'https://via.placeholder.com/300'}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                                />
                                {product.countInStock === 0 && (
                                    <div className="absolute top-0 right-0 p-2">
                                        <span className="bg-hot-magenta text-midnight text-xs font-bold px-2 py-1 rounded">Out of Stock</span>
                                    </div>
                                )}
                            </div>
                            <h3 className="text-lg font-semibold text-neon-blue group-hover:text-hot-magenta transition">{product.name}</h3>
                            <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-bold bg-gradient-to-r from-neon-blue to-hot-magenta bg-clip-text text-transparent">₹{product.price}</span>
                                <div className="flex text-hot-magenta text-sm">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="ml-1 text-gray-400">4.8</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
