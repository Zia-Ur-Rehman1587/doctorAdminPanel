'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, BellRing, BriefcaseMedical, ChevronRight, LayoutDashboard, Logs, UsersRound } from 'lucide-react';
import IconSideBarClose from '../../../components/Icons/IconSideBarClose';

interface SidebarProps {
    isOpen: boolean;
    onToggle: () => void;
}

const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Seniors', path: '/seniors', icon: UsersRound },
    { name: 'Reminders', path: '/reminders', icon: BellRing },
    { name: 'Logs', path: '/logs', icon: Logs },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
    const pathname = usePathname();

    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onToggle}
                />
            )}

            {/* Sidebar */}
            
            <aside
                className={` flex flex-col gap-5
          fixed top-0  h-full z-50 p-4!
          transition-all duration-300 ease-in-out
          ${isOpen ? 'w-64 left-0' : 'w-0 -left-full'}
          bg-primary border-r border-white/10
        `}
            >
                {/* Logo Area */}
                <div className="h-20 flex items-center justify-between px-4 border-b border-white/10">
                    <div className={`flex items-center gap-3 ${!isOpen && 'justify-center w-full'}`}>
                        <div className="w-10 h-10 rounded-lg  from-primary to-secondary flex items-center justify-center text-2xl">
                            <BriefcaseMedical className='text-white ' />                        </div>
                        {isOpen && (
                            <span className="font-bold text-lg text-white">
                                MediCare
                            </span>
                        )}
                    </div>

                    {/* Toggle Button */}
                    <button
                        onClick={onToggle}
                        className={`
              p-2 rounded-lg hover:bg-white/5 w-8 h-8 cursor-pointer transition-colors
             
            `}
                        aria-label="Toggle sidebar"
                    >


                        <IconSideBarClose />
                    </button>
                </div>

                {/* Gutenberg Toggle (when closed) */}
                {/* {!isOpen && (
                    <button
                        onClick={onToggle}
                        className="w-full p-4 cursor-pointer hover:bg-white/5 transition-colors flex justify-center"
                        aria-label="Open sidebar"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                )} */}

                {/* Navigation Menu */}
                <nav className="mt-6 px-3 flex flex-col gap-4">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.path || pathname.includes(item.path);
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`
                  flex items-center gap-3 p-2! mb-2 rounded-lg
                  transition-all duration-200
                  ${isActive
                                        ? 'bg-white text-black'
                                        : 'hover:bg-[#333a48]/60 text-foreground-muted hover:text-foreground'
                                    }
                  ${!isOpen && 'justify-center'}
                `}
                            >
                                <span className="text-2xl">{<item.icon className={`${isActive ? 'fill-black' : ''}`} />}</span>
                                {isOpen && (
                                    <span className="font-medium text-sm">{item.name}</span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                {isOpen && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
                        <div className="text-xs text-foreground-muted text-center">
                            v1.0.0 • MediCare Admin
                        </div>
                    </div>
                )}
            </aside>
        </>
    );
};
