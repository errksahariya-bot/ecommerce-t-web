"use client";

import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-hot-toast';

interface CartItem {
    product: string;
    name: string;
    image: string;
    price: number;
    countInStock: number;
    qty: number;
    size?: string;
    color?: string;
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
    shippingAddress: any;
    saveShippingAddress: (data: any) => void;
    paymentMethod: string;
    savePaymentMethod: (data: string) => void;
    itemsPrice: string;
    shippingPrice: string;
    taxPrice: string;
    totalPrice: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [shippingAddress, setShippingAddress] = useState({});
    const [paymentMethod, setPaymentMethod] = useState('Razorpay');

    useEffect(() => {
        const cartItemsFromStorage = localStorage.getItem('cartItems')
            ? JSON.parse(localStorage.getItem('cartItems')!)
            : [];
        setCartItems(cartItemsFromStorage);

        const shippingAddressFromStorage = localStorage.getItem('shippingAddress')
            ? JSON.parse(localStorage.getItem('shippingAddress')!)
            : {};
        setShippingAddress(shippingAddressFromStorage);
    }, []);

    const addToCart = (item: CartItem) => {
        const existItem = cartItems.find((x) => x.product === item.product);

        let newCartItems = [];
        if (existItem) {
            newCartItems = cartItems.map((x) =>
                x.product === existItem.product ? item : x
            );
        } else {
            newCartItems = [...cartItems, item];
        }

        setCartItems(newCartItems);
        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        toast.success('Item added to cart');
    };

    const removeFromCart = (id: string) => {
        const newCartItems = cartItems.filter((x) => x.product !== id);
        setCartItems(newCartItems);
        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        toast.success('Item removed from cart');
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('cartItems');
    };

    const saveShippingAddress = (data: any) => {
        setShippingAddress(data);
        localStorage.setItem('shippingAddress', JSON.stringify(data));
    };

    const savePaymentMethod = (data: string) => {
        setPaymentMethod(data);
        localStorage.setItem('paymentMethod', JSON.stringify(data));
    };

    const addDecimals = (num: number) => {
        return (Math.round(num * 100) / 100).toFixed(2);
    };

    const itemsPrice = addDecimals(
        cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
    );
    const shippingPrice = addDecimals(Number(itemsPrice) > 500 ? 0 : 50); // Free shipping over 500
    const taxPrice = addDecimals(Number(itemsPrice) * 0.18); // 18% GST
    const totalPrice = addDecimals(
        Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice)
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                clearCart,
                shippingAddress,
                saveShippingAddress,
                paymentMethod,
                savePaymentMethod,
                itemsPrice,
                shippingPrice,
                taxPrice,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
