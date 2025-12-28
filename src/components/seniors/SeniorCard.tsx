'use client';

import React, { useState } from 'react';
import { Senior } from '@/types/senior';
import { Contact, MapPin, Phone } from 'lucide-react';

interface SeniorCardProps {
    senior: Senior;
    onEdit: (senior: Senior) => void;
    onDelete: (id: string) => void;
}

export const SeniorCard: React.FC<SeniorCardProps> = ({ senior, onEdit, onDelete }) => {
    const [showMenu, setShowMenu] = useState(false);

    const getStatusColor = (status: string) => {
        return status === 'active' ? 'var(--success)' : 'var(--foreground-muted)';
    };

    return (
        <div className="bg-white! text-black border border-gray-200 p-6! rounded-lg relative z-10">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xl font-bold">
                        {senior.name
                            .split(' ')
                            .map(n => n[0])
                            .join('')
                            .toUpperCase()
                            .slice(0, 2)}
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">{senior.name}</h3>
                        <p className="text-sm text-foreground-muted">{senior.email}</p>
                    </div>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setShowMenu(prev => !prev)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                    </button>

                    {showMenu && (
                        <>
                            {/* Click-outside backdrop */}
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setShowMenu(false)}
                            />

                            {/* Dropdown */}
                            <div className="absolute right-0 p-2! top-full mt-2 w-32 rounded-lg shadow-xl bg-white text-black z-50 overflow-hidden">
                                <button
                                    onClick={() => {
                                        onEdit(senior);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-4! text-left text-sm rounded-sm! py-2! hover:bg-primary/5 cursor-pointer transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => {
                                        onDelete(senior.id);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-4! text-left text-sm rounded-sm! py-2! hover:bg-primary/5 cursor-pointer transition-colors text-error"
                                >
                                    Delete
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="space-y-2 mb-4 flex flex-col gap-1.5 py-4!">
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-foreground-muted w-4 h-4"><Phone className='w-full h-full'/></span>
                    <span>{senior.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                      <span className="text-foreground-muted w-4 h-4"><MapPin className='w-full h-full'/></span>
                    <span className="line-clamp-1">{senior.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                      <span className="text-foreground-muted w-4 h-4"><Contact  className='w-full h-full'/></span>
                    <span>
                        {senior.emergencyContact} - {senior.emergencyPhone}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div
                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                        background: `${getStatusColor(senior.status)}20`,
                        color: getStatusColor(senior.status),
                    }}
                >
                    <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: getStatusColor(senior.status) }}
                    />
                    {senior.status.charAt(0).toUpperCase() +
                        senior.status.slice(1)}
                </div>
                <div className="text-xs text-foreground-muted">
                    {senior.alerts.length} alert
                    {senior.alerts.length !== 1 ? 's' : ''}
                </div>
            </div>
        </div>
    );
};
