"use client";

import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LayoutDashboard, ShoppingBag, ListOrdered, Users } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user || !user.isAdmin) {
                router.push('/login');
            }
        }
    }, [user, loading, router]);

    if (loading || !user || !user.isAdmin) {
        return <div className="flex justify-center items-center h-screen">Loading Admin...</div>;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-indigo-900 text-white flex flex-col">
                <div className="p-6">
                    <h2 className="text-2xl font-bold font-serif">Admin Panel</h2>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center px-4 py-3 text-gray-300 hover:bg-indigo-800 hover:text-white rounded transition">
                        <LayoutDashboard className="w-5 h-5 mr-3" />
                        Dashboard
                    </Link>
                    <Link href="/admin/products" className="flex items-center px-4 py-3 text-gray-300 hover:bg-indigo-800 hover:text-white rounded transition">
                        <ShoppingBag className="w-5 h-5 mr-3" />
                        Products
                    </Link>
                    <Link href="/admin/orders" className="flex items-center px-4 py-3 text-gray-300 hover:bg-indigo-800 hover:text-white rounded transition">
                        <ListOrdered className="w-5 h-5 mr-3" />
                        Orders
                    </Link>
                    <Link href="/admin/users" className="flex items-center px-4 py-3 text-gray-300 hover:bg-indigo-800 hover:text-white rounded transition">
                        <Users className="w-5 h-5 mr-3" />
                        Users
                    </Link>
                </nav>
                <div className="p-4 border-t border-indigo-800">
                    <Link href="/" className="block text-center text-sm text-gray-400 hover:text-white">Back to Site</Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}
