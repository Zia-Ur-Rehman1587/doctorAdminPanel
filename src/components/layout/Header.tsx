'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { CircleUser, Menu } from 'lucide-react';
import Image from 'next/image';

export const Header: React.FC<{ onToggle: React.Dispatch<React.SetStateAction<boolean>>; isOpen?: boolean }> = ({ onToggle, isOpen }) => {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [showDropdown, setShowDropdown] = useState(false);
    const [image, setImage] = useState<string>("")

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    // const getInitials = (name: string) => {
    //     return name
    //         .split(' ')
    //         .map((n) => n[0])
    //         .join('')
    //         .toUpperCase()
    //         .slice(0, 2);
    // };

    return (
        <header className="h-20 bg-primary border-b border-white/10 flex items-center justify-between p-4! md::p-6!">
            <div className="flex gap-2 md:gap-5 items-center">
                {/* Toggle Button */}
                {!isOpen && <div className="w-8 h-8 cursor-pointer" onClick={() => onToggle(prev => !prev)}>

                    <Menu className='w-full h-full' />
                </div>}
                <div>
                    <h1 className="text-xl text-nowrap md:text-2xl font-bold text-white">
                        {user?.role === 'admin' ? 'Admin Dashboard' : 'Senior Portal'}
                    </h1>
                    <p className="text-xs text-nowrap sm:text-sm md:text-base text-foreground-muted">
                        Welcome back, {user?.name}
                    </p>
                </div>
            </div>

            {/* User Menu */}
            <div className="relative">
                <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-3 p-2 cursor-pointer rounded-lg hover:bg-white/5 transition-colors"
                >


                    {/* Avatar */}
                    <div className="cursor-pointer  rounded-full  from-primary to-secondary flex items-center justify-center text-sm font-bold">

                        {
                            image ?
                                <div className="relative">
                                    <Image
                                        src={image}
                                        alt='image-profile'
                                        width={32}
                                        height={32}

                                    />    </div> :

                                <div className="w-8 shrink-0 h-8 rounded-full flex items-center justify-center ">

                                    <CircleUser className='w-full h-full' />
                                </div>
                        }

                    </div>
                    {/* <div className="hidden md:block text-left">
                        <div className="text-sm font-medium">{user?.name}</div>
                        <div className="text-xs text-foreground-muted capitalize">{user?.role}</div>
                    </div> */}
                    {/* <svg
                        className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg> */}
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setShowDropdown(false)}
                        />
                        <div className="absolute top-full flex flex-col gap-5! p-4! right-0 mt-2  bg-black text-white rounded-lg shadow-xl z-50 overflow-hidden animate-scale-in w-fit">
                            <div className="flex flex-col gap-1">
                                <div className="flex gap-2 items-center w-fit">
                                    {
                                        image ?
                                            <div className="relative">
                                                <Image
                                                    src={image}
                                                    alt='image-profile'
                                                    width={32}
                                                    height={32}

                                                />    </div> :

                                            <div className="w-8 shrink-0 h-8 rounded-full flex items-center justify-center ">

                                                <CircleUser className='w-full h-full' />
                                            </div>
                                    }
                                    <div className="flex flex-col gap-0.5 w-fit">
                                        <div className="text-sm  font-medium">{user?.name}</div>
                                        <div className="text-xs text-foreground-muted">{user?.email}</div>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full cursor-pointer rounded-lg py-2  text-left text-sm transition-colors flex items-center gap-2 text-error pl-2!"
                            >
                                <svg
                                    className="w-6 h-6 "
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                    />
                                </svg>
                                Sign Out
                            </button>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
};
