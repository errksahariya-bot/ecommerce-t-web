"use client";

import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Cart() {
    const { cartItems, removeFromCart, addToCart, clearCart, totalPrice } = useCart();
    const router = useRouter();

    const checkoutHandler = () => {
        router.push('/login?redirect=/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <h2 className="text-3xl font-bold font-serif mb-6">Your Cart is Empty</h2>
                <Link href="/shop" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold">
                    <ArrowLeft className="mr-2" /> Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold font-serif mb-8">Shopping Cart</h1>

            <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start xl:gap-x-16">
                <section className="lg:col-span-7">
                    <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
                        {cartItems.map((item) => (
                            <li key={item.product} className="flex py-6 sm:py-10">
                                <div className="flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48"
                                    />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                        <div>
                                            <div className="flex justify-between">
                                                <h3 className="text-sm">
                                                    <Link href={`/product/${item.product}`} className="font-medium text-gray-700 hover:text-gray-800">
                                                        {item.name}
                                                    </Link>
                                                </h3>
                                            </div>
                                            <div className="mt-1 flex text-sm">
                                                <p className="text-gray-500">{item.color}</p>
                                                {item.size ? (
                                                    <p className="ml-4 pl-4 border-l border-gray-200 text-gray-500">{item.size}</p>
                                                ) : null}
                                            </div>
                                            <p className="mt-1 text-sm font-medium text-gray-900">₹{item.price}</p>
                                        </div>

                                        <div className="mt-4 sm:mt-0 sm:pr-9">
                                            <div className="flex items-center border border-gray-300 rounded w-max">
                                                <button onClick={() => addToCart({ ...item, qty: Math.max(1, item.qty - 1) })} className="p-1 hover:bg-gray-100"><Minus className="w-4 h-4" /></button>
                                                <span className="px-2">{item.qty}</span>
                                                <button onClick={() => addToCart({ ...item, qty: Math.min(item.countInStock, item.qty + 1) })} className="p-1 hover:bg-gray-100"><Plus className="w-4 h-4" /></button>
                                            </div>

                                            <div className="absolute top-0 right-0">
                                                <button onClick={() => removeFromCart(item.product)} className="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500">
                                                    <span className="sr-only">Remove</span>
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Order Summary */}
                <section className="mt-16 bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5">
                    <h2 className="text-lg font-medium text-gray-900">Order summary</h2>

                    <div className="mt-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">Subtotal</p>
                            <p className="text-sm font-medium text-gray-900">₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <p className="text-base font-medium text-gray-900">Order total</p>
                            <p className="text-base font-medium text-gray-900">₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <button
                            onClick={checkoutHandler}
                            className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                        >
                            Checkout
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
}
