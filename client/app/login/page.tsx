"use client";

import { useState } from 'react';
import Link from 'next/link';
import api from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data.token, data);
            toast.success('Successfully logged in!');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-midnight px-4">
            <div className="max-w-md w-full space-y-8 bg-midnight border border-neon-blue/30 p-10 rounded-xl shadow-lg shadow-neon-blue/20">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-bold bg-gradient-to-r from-neon-blue to-hot-magenta bg-clip-text text-transparent font-serif">Welcome Back</h2>
                    <p className="mt-2 text-sm text-gray-400">
                        Sign in to your Baba Paridhaan account
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <input
                                type="email"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-neon-blue/30 placeholder-gray-500 text-white bg-midnight/50 rounded-t-md focus:outline-none focus:ring-neon-blue focus:border-neon-blue focus:z-10 sm:text-sm"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-neon-blue/30 placeholder-gray-500 text-white bg-midnight/50 rounded-b-md focus:outline-none focus:ring-neon-blue focus:border-neon-blue focus:z-10 sm:text-sm"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-midnight bg-gradient-to-r from-neon-blue to-hot-magenta hover:shadow-lg hover:shadow-hot-magenta/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neon-blue disabled:opacity-50 transition"
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </div>
                </form>
                <div className="text-center">
                    <p className="text-sm text-gray-400">
                        Don-t have an account?{' '}
                        <Link href="/register" className="font-medium text-neon-blue hover:text-hot-magenta transition">
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
