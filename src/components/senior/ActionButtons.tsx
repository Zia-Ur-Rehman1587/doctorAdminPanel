'use client';

import React, { useState } from 'react';
import { addLog } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

export const ActionButtons: React.FC = () => {
    const { user } = useAuth();
    const [takenLoading, setTakenLoading] = useState(false);
    const [helpLoading, setHelpLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState<string | null>(null);

    const handleTaken = async () => {
        setTakenLoading(true);
        try {
            if (user) {
                await addLog({
                    action: 'medication_taken',
                    userId: user.id,
                    userName: user.name,
                    userRole: user.role,
                    description: `${user.name} confirmed medication taken`,
                });
                setShowSuccess('Medication confirmed! ✅');
                setTimeout(() => setShowSuccess(null), 3000);
            }
        } catch (error) {
            console.error('Failed to log medication:', error);
        } finally {
            setTakenLoading(false);
        }
    };

    const handleHelp = async () => {
        setHelpLoading(true);
        try {
            if (user) {
                await addLog({
                    action: 'help_requested',
                    userId: user.id,
                    userName: user.name,
                    userRole: user.role,
                    description: `${user.name} requested help`,
                });
                setShowSuccess('Help request sent! 🆘');
                setTimeout(() => setShowSuccess(null), 3000);
            }
        } catch (error) {
            console.error('Failed to request help:', error);
        } finally {
            setHelpLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            {showSuccess && (
                <div className="card bg-success/20 border border-success/30 text-success animate-slide-in-up">
                    <p className="text-center font-semibold">{showSuccess}</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Taken Button */}
                <button
                    onClick={handleTaken}
                    disabled={takenLoading}
                    className="relative overflow-hidden rounded-2xl p-8 text-center transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                        boxShadow: '0 10px 30px rgba(67, 233, 123, 0.3)',
                    }}
                >
                    <div className="text-6xl mb-4">💊</div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                        {takenLoading ? 'Confirming...' : 'Medication Taken'}
                    </h3>
                    <p className="text-white/90 text-sm">
                        Tap to confirm you've taken your medication
                    </p>
                </button>

                {/* Help Button */}
                <button
                    onClick={handleHelp}
                    disabled={helpLoading}
                    className="relative overflow-hidden rounded-2xl p-8 text-center transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                        boxShadow: '0 10px 30px rgba(250, 112, 154, 0.3)',
                    }}
                >
                    <div className="text-6xl mb-4">🆘</div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                        {helpLoading ? 'Sending...' : 'Need Help'}
                    </h3>
                    <p className="text-white/90 text-sm">
                        Tap if you need immediate assistance
                    </p>
                </button>
            </div>
        </div>
    );
};
