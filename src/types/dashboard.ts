export interface AnalyticsData {
    id: string;
    title: string;
    value: number | string;
    change?: number;
    changeType?: 'increase' | 'decrease';
    
    icon: React.ReactNode;
    color: string;
    description?: string;
}

export interface DashboardStats {
    totalSeniors: number;
    activeSeniors: number;
    pendingReminders: number;
    completedReminders: number;
    helpRequests: number;
    medicationsTaken: number;
}
