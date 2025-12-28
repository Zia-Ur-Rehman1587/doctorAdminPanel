'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { getReminders, getSeniors, createReminder, deleteReminder, addLog } from '@/lib/api';
import { Reminder, ReminderFormData } from '@/types/reminder';
import { Senior } from '@/types/senior';
import { formatDateTime, getRelativeTime } from '@/lib/dateUtils';
import { Calendar1, Clock, User } from 'lucide-react';
import SelectField from '../../../components/reusable/SelectInput';
const options = [
    { value: 'Margaret Johnson', label: 'Margaret Johnson' },
    { value: 'Robert Williams', label: 'Robert Williams' },
    { value: 'Dorothy Martinez', label: 'Dorothy Martinez' },
];
export default function RemindersPage() {
    const { isAuthenticated, user, isLoading } = useAuth();
    const router = useRouter();
    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [seniors, setSeniors] = useState<Senior[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [selectFilterValue, setSelectFilterValue] = useState<string>('');
    const [formData, setFormData] = useState<ReminderFormData>({
        title: '',
        description: '',
        dateTime: '',
        seniorId: '',
        repeat: 'none',
    });


    // seniors filtert

    // ✅ FIXED FILTER
    const filteredReminders = useMemo(() => {
        const selected = selectFilterValue.trim().toLowerCase();

        if (!selected) return reminders;

        return reminders.filter((rem) =>
            rem.seniorName?.toLowerCase().includes(selected)
        );
    }, [selectFilterValue, reminders]);



    useEffect(() => {
        const fetchData = async () => {
            try {
                const [remindersData, seniorsData] = await Promise.all([
                    getReminders(),
                    getSeniors(),
                ]);
                setReminders(remindersData);
                setSeniors(seniorsData);
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated && user?.role === 'admin') {
            fetchData();
        }
    }, [isAuthenticated, user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newReminder = await createReminder(formData);
            setReminders([...reminders, newReminder]);
            setShowForm(false);
            setFormData({
                title: '',
                description: '',
                dateTime: '',
                seniorId: '',
                repeat: 'none',
            });

            if (user) {
                await addLog({
                    action: 'reminder_created',
                    userId: user.id,
                    userName: user.name,
                    userRole: user.role,
                    description: `Created reminder: ${formData.title}`,
                });
            }
        } catch (error) {
            console.error('Failed to create reminder:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this reminder?')) return;

        try {
            const success = await deleteReminder(id);
            if (success) {
                const deletedReminder = reminders.find(r => r.id === id);
                setReminders(reminders.filter(r => r.id !== id));

                if (user && deletedReminder) {
                    await addLog({
                        action: 'reminder_deleted',
                        userId: user.id,
                        userName: user.name,
                        userRole: user.role,
                        description: `Deleted reminder: ${deletedReminder.title}`,
                    });
                }
            }
        } catch (error) {
            console.error('Failed to delete reminder:', error);
        }
    };

    // if (isLoading || loading) {
    //     return (
    //         <AdminLayout>
    //             <div className="flex items-center justify-center h-96">
    //                 <div className="animate-pulse text-foreground-muted">Loading...</div>
    //             </div>
    //         </AdminLayout>
    //     );
    // }

    return (
        <AdminLayout>
            <div className="space-y-6 flex flex-col gap-6">
                {/* Page Header */}
                <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between animate-fade-in text-black">
                        <div>
                            <h2 className="text-3xl font-bold mb-2 ">Reminders</h2>
                            <p className="text-foreground-muted">
                                Schedule and manage medication and appointment reminders
                            </p>
                        </div>
                        <button
                            onClick={() => setShowForm(true)}
                            className="bg-white flex gap-1 items-center border border-gray-200 px-4! py-2! hover:bg-primary hover:text-white cursor-pointer rounded-sm"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            New Reminder
                        </button>
                    </div>
                    <div className="relative">

                        <SelectField value={selectFilterValue} className='w-1/3' name='select-filter' label='' onChange={(value) => {
                            console.log(value)
                            setSelectFilterValue(value)
                        }} options={options} />
                    </div>
                </div>

                {/* Reminders List */}
                {filteredReminders?.length === 0 ? (
                    <div className="card text-center py-12">
                        <div className="text-6xl mb-4">🔔</div>
                        <h3 className="text-xl font-semibold mb-2">No reminders yet</h3>
                        <p className="text-foreground-muted mb-6">
                            Create your first reminder to get started
                        </p>
                        <button onClick={() => setShowForm(true)} className="btn btn-primary">
                            New Reminder
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4 flex flex-col gap-4">
                        {filteredReminders?.map((reminder, index) => (
                            <div
                                key={reminder.id}
                                className="bg-white border border-gray-200 rounded-lg p-4! text-black animate-slide-in-up"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 flex flex-col gap-2">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold">{reminder.title}</h3>
                                            <span className="px-3! py-1.5! rounded-full text-xs font-semibold bg-primary/20 text-primary-light">
                                                {reminder.repeat !== 'none' ? reminder.repeat : 'one-time'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-foreground-muted mb-3">{reminder.description}</p>
                                        <div className="flex items-center gap-4 text-sm">
                                            <div className="flex items-center gap-2">
                                                <span className='w-6 h-6'><User className='w-full h-full' /></span>
                                                <span>{reminder.seniorName}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className='w-5 h-5'><Calendar1 className='w-full h-full' /></span>
                                                <span>{formatDateTime(reminder.dateTime)}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-accent">
                                                <span className='w-5 h-5'><Clock className='w-full h-full' /></span>
                                                <span>{getRelativeTime(reminder.dateTime)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(reminder.id)}
                                        className="p-2 hover:bg-error/20 rounded-lg transition-colors text-error"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-black/80 rounded-2xl max-w-lg w-full animate-scale-in p-5!">
                        <div className="p-6 border-b border-white/10">
                            <h2 className="text-2xl font-bold">Create Reminder</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className='flex flex-col gap-2 p-2!'>
                                <label className="block text-sm font-medium mb-2">Title *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                    className="input"
                                    placeholder="Morning Medication"
                                />
                            </div>

                            <div className='flex flex-col gap-2 p-2!'>
                                <label className="block text-sm font-medium mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={3}
                                    className="input resize-none"
                                    placeholder="Take blood pressure medication with water"
                                />
                            </div>

                            <div className='flex flex-col gap-2 p-2!'>
                                <label className="block text-sm font-medium mb-2">Senior *</label>
                                <select
                                    value={formData.seniorId}
                                    onChange={(e) => setFormData({ ...formData, seniorId: e.target.value })}
                                    required
                                    className="input appearance-none text-black"
                                >
                                    <option value="" className='text-black'>Select a senior</option>
                                    {seniors.map((senior) => (
                                        <option className='text-black' key={senior.id} value={senior.id}>
                                            {senior.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className='flex flex-col gap-2 p-2!'>
                                <label className="block text-sm font-medium mb-2">Date & Time *</label>
                                <input
                                    type="datetime-local"
                                    value={formData.dateTime}
                                    onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
                                    required
                                    className="input"
                                />
                            </div>

                            <div className='flex flex-col gap-2 p-2!'>
                                <label className="block text-sm font-medium mb-2">Repeat</label>
                                <select
                                    value={formData.repeat}
                                    onChange={(e) => setFormData({ ...formData, repeat: e.target.value as any })}
                                    className="input appearance-none"
                                >
                                    <option className='text-black' value="none">One-time</option>
                                    <option className='text-black' value="daily">Daily</option>
                                    <option className='text-black' value="weekly">Weekly</option>
                                    <option className='text-black' value="monthly">Monthly</option>
                                </select>
                            </div>

                            <div className="flex gap-3 pt-4! justify-end">
                                <button type="submit" className="border border-gray-200 px-4! py-1.5! rounded-lg cursor-pointer">
                                    Create Reminder
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="btn btn-secondary"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
