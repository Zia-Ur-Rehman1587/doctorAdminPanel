'use client';

import React, { useState } from 'react';
import { Reminder } from '@/types/reminder';
import { formatDateTime } from '@/lib/dateUtils';

interface ReminderPopupProps {
    reminders: Reminder[];
    onClose: () => void;
}

export const ReminderPopup: React.FC<ReminderPopupProps> = ({ reminders, onClose }) => {
    if (reminders.length === 0) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-2xl max-w-md w-full animate-scale-in">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-warning to-error flex items-center justify-center text-2xl">
                            🔔
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Upcoming Reminders</h2>
                            <p className="text-sm text-foreground-muted">
                                {reminders.length} reminder{reminders.length !== 1 ? 's' : ''} pending
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
                    {reminders.map((reminder) => (
                        <div
                            key={reminder.id}
                            className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/30 transition-colors"
                        >
                            <h3 className="font-semibold mb-1">{reminder.title}</h3>
                            <p className="text-sm text-foreground-muted mb-2">{reminder.description}</p>
                            <div className="flex items-center gap-2 text-xs text-accent">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {formatDateTime(reminder.dateTime)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 border-t border-white/10">
                    <button onClick={onClose} className="btn btn-primary w-full">
                        Got it!
                    </button>
                </div>
            </div>
        </div>
    );
};
