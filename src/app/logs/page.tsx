'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { getLogs } from '@/lib/api';
import { Log, LogAction } from '@/types/log';
import { formatDateTime } from '@/lib/dateUtils';
import { BellRing, BookText, Check, HeartHandshake, Lock, Pencil, Pill, Plus, Siren, Trash, X } from 'lucide-react';

export default function LogsPage() {
    const { isAuthenticated, user, isLoading } = useAuth();
    const router = useRouter();
    const [logs, setLogs] = useState<Log[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<LogAction | 'all'>('all');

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
        const fetchLogs = async () => {
            try {
                const data = await getLogs();
                setLogs(data);
            } catch (error) {
                console.error('Failed to fetch logs:', error);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated && user?.role === 'admin') {
            fetchLogs();
        }
    }, [user]);

    const getActionIcon = (action: LogAction) => {
        const icons: Record<LogAction, any> = {
            login: <Lock />,
            logout: <Siren />,
            senior_created: <Plus />,
            senior_updated: <Pencil />,
            senior_deleted: <Trash />,
            reminder_created: <BellRing />,
            reminder_updated: <BookText />,
            reminder_deleted: <X />,
            reminder_completed: <Check />,
            help_requested: <HeartHandshake />,
            medication_taken: <Pill />,
        };
        return icons[action] || <BookText />;
    };

    const getActionColor = (action: LogAction) => {
        if (action.includes('created')) return 'var(--success)';
        if (action.includes('deleted')) return 'var(--error)';
        if (action.includes('updated')) return 'var(--info)';
        if (action === 'help_requested') return 'var(--warning)';
        return 'var(--foreground-muted)';
    };

    const filteredLogs = filter === 'all'
        ? logs
        : logs.filter(log => log.action === filter);

    if (isLoading || loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-96">
                    <div className="animate-pulse text-foreground-muted">Loading...</div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="space-y-6 flex flex-col gap-6">
                {/* Page Header */}
                <div className="animate-fade-in text-black">
                    <h2 className="text-3xl font-bold mb-2">Activity Logs</h2>
                    <p className="text-foreground-muted">
                        Track all system activities and user actions
                    </p>
                </div>

                {/* Filter */}
                <div className="bg-white border border-gray-200 p-5! rounded-lg text-black flex flex-col gap-2">
                    <label className="block text-sm font-medium mb-2">Filter by Action</label>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as any)}
                        className=" max-w-xs text-black! appearance-none border border-gray-200 p-2! rounded-lg focus:outline-none"
                    >
                        <option className='text-black' value="all">All Actions</option>
                        <option className='text-black' value="login">Login</option>
                        <option className='text-black' value="logout">Logout</option>
                        <option className='text-black' value="senior_created">Senior Created</option>
                        <option className='text-black' value="senior_updated">Senior Updated</option>
                        <option className='text-black' value="senior_deleted">Senior Deleted</option>
                        <option className='text-black' value="reminder_created">Reminder Created</option>
                        <option className='text-black' value="reminder_deleted">Reminder Deleted</option>
                        <option className='text-black' value="help_requested">Help Requested</option>
                        <option className='text-black' value="medication_taken">Medication Taken</option>
                    </select>
                </div>

                {/* Logs List */}
                {filteredLogs.length === 0 ? (
                    <div className="bg-white text-black border border-gray-200 p-5! rounded-lg text-center py-12 flex flex-col gap-4">
                        <div className="text-6xl mb-4">📋</div>
                        <h3 className="text-xl font-semibold mb-2">No logs found</h3>
                        <p className="text-foreground-muted">
                            {filter === 'all' ? 'No activity logs available' : 'No logs match the selected filter'}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredLogs.map((log, index) => (
                            <div
                                key={log.id}
                                className="bg-white text-black border border-gray-200 p-5! rounded-lg animate-slide-in-up"
                                style={{ animationDelay: `${index * 30}ms` }}
                            >
                                <div className="flex items-start gap-4">
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                                        style={{ background: `${getActionColor(log.action)}20` }}
                                    >
                                        {getActionIcon(log.action)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4 mb-1">
                                            <h3 className="font-semibold">{log.description}</h3>
                                            <span className="text-xs text-foreground-muted whitespace-nowrap">
                                                {formatDateTime(log.timestamp)}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-foreground-muted">
                                            <span>👤 {log.userName}</span>
                                            <span className="px-2 py-0.5 rounded-full text-xs bg-white/5 capitalize">
                                                {log.userRole}
                                            </span>
                                            <span className="px-2 py-0.5 rounded-full text-xs bg-white/5">
                                                {log.action.replace(/_/g, ' ')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
