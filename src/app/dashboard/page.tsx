'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { AnalyticsCard } from '@/components/dashboard/AnalyticsCard';
import { getDashboardStats } from '@/lib/api';
import { AnalyticsData, DashboardStats } from '@/types/dashboard';
import { BadgeCheck, BellRing, Handshake, HeartHandshake, Pill, User, UserRound, UsersRound } from 'lucide-react';

export default function DashboardPage() {
    const { isAuthenticated, user, isLoading } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     if (!isLoading) {
    //         if (!isAuthenticated) {
    //             router.push('/login');
    //         } else if (user?.role !== 'admin') {
    //             router.push('/senior-dashboard');
    //         }
    //     }
    // }, [isAuthenticated, user, isLoading, router]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data);
            } catch (error) {
                console.error('Failed to fetch dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated && user?.role === 'admin') {
            fetchStats();
        }
    }, [isAuthenticated, user]);

    if (isLoading || loading || !stats) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-96">
                    <div className="animate-pulse text-foreground-muted">Loading...</div>
                </div>
            </AdminLayout>
        );
    }

    const analyticsData: AnalyticsData[] = [
        {
            id: '1',
            title: 'Total Seniors',
            value: stats.totalSeniors,
            change: 12,
            changeType: 'increase',
            icon: <UsersRound />,
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            description: 'Registered in the system',
        },
        {
            id: '2',
            title: 'Active Seniors',
            value: stats.activeSeniors,
            change: 8,
            changeType: 'increase',
            icon: <BadgeCheck />,
            color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            description: 'Currently active users',
        },
        {
            id: '3',
            title: 'Pending Reminders',
            value: stats.pendingReminders,
            icon: <BellRing />,
            color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            description: 'Upcoming scheduled reminders',
        },
        {
            id: '4',
            title: 'Medications Taken',
            value: stats.medicationsTaken,
            change: 15,
            changeType: 'increase',
            icon: <Pill />,
            color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            description: 'This week',
        },
        {
            id: '5',
            title: 'Help Requests',
            value: stats.helpRequests,
            change: 3,
            changeType: 'decrease',
            icon: <HeartHandshake />,
            color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            description: 'Pending assistance needed',
        },
    ];

    return (
        <AdminLayout>
            <div className="space-y-6 flex flex-col gap-6">
                {/* Page Header */}
                <div className="animate-fade-in text-black">
                    <h2 className="text-3xl font-bold mb-2">Dashboard Overview</h2>
                    <p className="text-foreground-muted">
                        Monitor senior care metrics and system analytics
                    </p>
                </div>

                {/* Analytics Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-5 gap-8">
                    {analyticsData.map((data, index) => (
                        <AnalyticsCard key={data.id} data={data} index={index} />
                    ))}
                </div>

                {/* Recent Activity Section */}
                <div className="bg-white border border-gray-200 p-5! rounded-2xl text-black  animate-slide-in-up" style={{ animationDelay: '500ms' }}>
                    <div className="flex items-center justify-between mb-6 flex-wrap py-2!">
                        <h3 className="text-xl font-bold">Recent Activity</h3>
                        <button className=" px-4! py-2! rounded-lg bg-primary text-white text-sm">View All</button>
                    </div>

                    <div className="space-y-4">
                        {[
                            { icon: <UserRound />, text: 'New senior registered: Dorothy Martinez', time: '2 hours ago', color: 'var(--success)' },
                            { icon: <BellRing />, text: 'Reminder sent to Margaret Johnson', time: '3 hours ago', color: 'var(--info)' },
                            { icon: <Pill />, text: 'Medication taken by Robert Williams', time: '5 hours ago', color: 'var(--accent)' },
                            { icon: <Handshake />, text: 'Help request resolved for Senior #12', time: '6 hours ago', color: 'var(--warning)' },
                        ].map((activity, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 p-3 rounded-lg   transition-colors"
                            >
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                                    style={{ background: activity.color + '20' }}
                                >
                                    {activity.icon}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium">{activity.text}</p>
                                    <p className="text-xs text-foreground-muted">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
