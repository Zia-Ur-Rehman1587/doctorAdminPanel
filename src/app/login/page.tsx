'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { login, isAuthenticated, user } = useAuth();
    const {push} = useRouter();


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // const success = await login(email, password);
            if (email &&password) {
                // Redirect is handled by useEffect
                push('/dashboard')
            } else {
                setError('Invalid email or password');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex" style={{ background: '#ffffff' }}>
            {/* Left Side - Hero Image */}
            <div
                className="hidden lg:flex items-center justify-center lg:w-1/2 relative overflow-hidden"
                style={{
                    backgroundImage: 'url(/medicare_hero_image_1766644524457.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/60 to-purple-900/60" />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center px-16 text-white w-3/4 mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 leading-tight">
                        Compassionate Care<br />for Your Loved Ones
                    </h2>
                    <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                        Empowering healthcare professionals to provide exceptional senior care with our comprehensive management platform.
                    </p>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center  !flex-col p-8 !gap-5 px-4!">
                <div className="w-full max-w-md flex flex-col gap-4">
                    {/* Logo */}
                    <div className="mb-10 animate-fade-in">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                                <span className="text-2xl">🏥</span>
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold" style={{ color: '#dc2626' }}>
                                    MEDICARE
                                </h1>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">
                                    Connecting Hearts and Health
                                </p>
                            </div>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold mb-2" style={{ color: '#1a1a1a' }}>
                        Login 
                    </h2>
                    {/* <p className="text-gray-500 mb-8">
                        Haven't signed up yet?{' '}
                        <span className="text-red-500 font-medium cursor-pointer hover:underline">
                            Signup here
                        </span>
                    </p> */}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-5  flex flex-col gap-3 pt-5">
                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700">
                                Enter Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-10 py-1.5 rounded-lg border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                                style={{ background: '#f8f9fa', color: '#1a1a1a', height: '40px', padding: '20px' }}
                                placeholder="example@medicare.com"
                            />
                        </div>

                        {/* Password Field */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-2 text-gray-700">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full px-4 py-1.5 rounded-lg border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition-all pr-12"
                                    style={{ background: '#f8f9fa', color: '#1a1a1a', height: '40px',padding: '20px' }}
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            {/* <div className="flex justify-end mt-2">
                                <span className="text-sm text-red-500 font-medium cursor-pointer hover:underline">
                                    Forgot password?
                                </span>
                            </div> */}
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="p-3! rounded-lg bg-red-50 border border-red-200 animate-slide-in-up">
                                <p className="text-sm text-red-600">{error}</p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-4 rounded-lg font-semibold text-white transition-all duration-200 py-5 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl cursor-pointer"
                            style={{
                                background: '#dc2626',padding: '10px'
                            }}
                            onMouseEnter={(e) => {
                                if (!loading) {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.background = '#b91c1c';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.background = '#dc2626';
                            }}
                        >
                            {loading ? 'Signing in...' : 'Login'}
                        </button>

                        {/* Divider */}
                     

                      
                    </form>

                    {/* Footer */}
                    <p className="text-center mt-8 text-sm text-gray-500">
                        © 2024 Medicare. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
