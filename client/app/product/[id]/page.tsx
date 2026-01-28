"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { Star, Minus, Plus, ShoppingBag } from 'lucide-react';

export default function ProductScreen() {
    const { id } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<any>(null);
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');


    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
                if (data.sizes && data.sizes.length > 0) setSelectedSize(data.sizes[0]);
                if (data.colors && data.colors.length > 0) setSelectedColor(data.colors[0]);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart({
                product: product._id,
                name: product.name,
                image: product.images[0],
                price: product.price,
                countInStock: product.countInStock,
                qty,
                size: selectedSize,
                color: selectedColor
            });
            router.push('/cart');
        }
    };

    if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-900"></div></div>;
    if (!product) return <div className="text-center py-20">Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Product Images */}
                <div className="space-y-4">
                    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                        <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover object-center group-hover:opacity-75" />
                    </div>
                    {/* Thumbnail gallery placeholder */}
                </div>

                {/* Product Details */}
                <div>
                    <h1 className="text-3xl font-bold font-serif text-gray-900 mb-2">{product.name}</h1>
                    <div className="flex items-center mb-4">
                        <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-current' : 'text-gray-300'}`} />
                            ))}
                        </div>
                        <span className="ml-2 text-gray-500 text-sm">(120 reviews)</span>
                    </div>
                    <p className="text-3xl font-bold text-indigo-900 mb-6">₹{product.price}</p>
                    <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

                    <div className="space-y-6">
                        {/* Sizes */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-900">Size</h3>
                                <div className="grid grid-cols-4 gap-4 mt-2">
                                    {product.sizes.map((size: string) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`py-3 px-4 border rounded-md text-sm font-medium uppercase sm:flex-1 cursor-pointer focus:outline-none ${selectedSize === size ? 'bg-indigo-600 text-white border-transparent' : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity and Add to Cart */}
                        <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
                            <div className="flex items-center border border-gray-300 rounded">
                                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2 hover:bg-gray-100"><Minus className="w-4 h-4" /></button>
                                <span className="px-4 font-medium text-gray-900">{qty}</span>
                                <button onClick={() => setQty(Math.min(product.countInStock, qty + 1))} className="p-2 hover:bg-gray-100"><Plus className="w-4 h-4" /></button>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                disabled={product.countInStock === 0}
                                className="flex-1 bg-indigo-900 text-white py-3 px-8 rounded-md font-bold hover:bg-indigo-800 transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ShoppingBag className="mr-2 w-5 h-5" />
                                {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
