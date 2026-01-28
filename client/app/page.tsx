"use client";

import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  useEffect(() => {
    // Fetch featured products (placeholder for now)
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setFeaturedProducts(data.slice(0, 4));
      } catch (error) {
        console.error(error);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gradient-to-br from-midnight via-[#1a1a2e] to-midnight text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" alt="Hero Background" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-midnight/80 via-transparent to-midnight/80"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight">
            Wear the Pride of <br /> <span className="bg-gradient-to-r from-neon-blue via-hot-magenta to-neon-blue bg-clip-text text-transparent">Baba Paridhaan</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Premium T-shirts crafted for the modern Indian soul. Comfort meets culture.
          </p>
          <Link href="/shop" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-neon-blue to-hot-magenta text-midnight font-bold rounded-full hover:shadow-2xl hover:shadow-hot-magenta/60 transition transform hover:scale-105">
            Shop Now <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 font-serif text-neon-blue">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Men-s Collection', image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
            { name: 'Women-s Collection', image: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
            { name: 'Accessories', image: 'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }
          ].map((cat) => (
            <div key={cat.name} className="relative group overflow-hidden rounded-lg shadow-xl h-96 cursor-pointer border border-neon-blue/30 hover:border-hot-magenta/60 transition">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition duration-300 flex items-center justify-center">
                <h3 className="text-3xl font-bold text-neon-blue font-serif group-hover:text-hot-magenta transition">{cat.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-midnight/50 to-midnight/30 py-12 rounded-xl shadow-lg border border-neon-blue/20">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold font-serif text-neon-blue">Featured Collections</h2>
          <Link href="/shop" className="text-hot-magenta hover:text-neon-blue font-semibold flex items-center transition">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product._id} className="group">
                <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-midnight border border-neon-blue/20 group-hover:border-hot-magenta/60 transition">
                  <img src={product.images[0] || 'https://via.placeholder.com/300'} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-0 right-0 p-2">
                    <span className="bg-gradient-to-r from-neon-blue to-hot-magenta text-midnight text-xs font-bold px-3 py-1 rounded-full">New</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-midnight to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                    <button className="w-full bg-gradient-to-r from-neon-blue to-hot-magenta text-midnight font-bold py-2 rounded hover:shadow-lg hover:shadow-hot-magenta/50">Add to Cart</button>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-neon-blue">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold bg-gradient-to-r from-neon-blue to-hot-magenta bg-clip-text text-transparent">₹{product.price}</span>
                  <div className="flex text-hot-magenta text-sm">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-gray-400">4.5</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400">Loading premium collections...</p>
        )}
      </section>
    </div>
  );
}
