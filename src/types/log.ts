export type LogAction =
    | 'login'
    | 'logout'
    | 'senior_created'
    | 'senior_updated'
    | 'senior_deleted'
    | 'reminder_created'
    | 'reminder_updated'
    | 'reminder_deleted'
    | 'reminder_completed'
    | 'help_requested'
    | 'medication_taken';

export interface Log {
    id: string;
    action: LogAction;
    userId: string;
    userName: string;
    userRole: 'admin' | 'senior';
    description: string;
    timestamp: Date;
    metadata?: Record<string, any>;
}

export interface LogFilter {
    startDate?: Date;
    endDate?: Date;
    action?: LogAction;
    userId?: string;
}
