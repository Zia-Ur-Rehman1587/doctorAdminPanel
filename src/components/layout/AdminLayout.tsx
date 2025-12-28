'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import useIsDesktopScreen from '../../../libs/isDesktopScreenHook';

interface AdminLayoutProps {
    children: React.ReactNode;
    onToggle?: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, onToggle }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const isDesktopScreen = useIsDesktopScreen(); 


    return (
        <div className="min-h-screen bg-background flex">
            <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

            <div
                className="transition-all duration-500"
                style={
                    isDesktopScreen
                        ? {
                            width: sidebarOpen ? 'calc(100% - 16rem)' : '100%',
                            marginLeft: sidebarOpen ? '16rem' : '0rem',
                        }
                        : {
                            width: '100%',
                            marginLeft: '0rem',
                        }
                }
            >
                <Header isOpen={sidebarOpen} onToggle={setSidebarOpen} />

                <main className="p-10!">
                    <div className=" mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
