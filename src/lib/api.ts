import { Senior, SeniorFormData } from '@/types/senior';
import { Reminder, ReminderFormData } from '@/types/reminder';
import { Log } from '@/types/log';
import { DashboardStats } from '@/types/dashboard';

// Mock data storage (in a real app, this would be API calls)
export const seniors: Senior[] = [
    {
        id: '1',
        name: 'Margaret Johnson',
        email: 'margaret.j@email.com',
        password:'password',
        phone: '+1 234-567-8901',
        address: '123 Oak Street, Springfield, IL 62701',
        dateOfBirth: '1945-03-15',
        medicalInfo: 'Hypertension, Diabetes Type 2',
        emergencyContact: 'Sarah Johnson (Daughter)',
        emergencyPhone: '+1 234-567-8902',
        alerts: [],
        status: 'active',
        lastActivity: new Date(),
        createdAt: new Date('2024-01-15'),
    },
    {
        id: '2',
        name: 'Robert Williams',
        email: 'robert.w@email.com',
         password:'password',
        phone: '+1 234-567-8903',
        address: '456 Maple Avenue, Springfield, IL 62702',
        dateOfBirth: '1938-07-22',
        medicalInfo: 'Arthritis, Heart condition',
        emergencyContact: 'Michael Williams (Son)',
        emergencyPhone: '+1 234-567-8904',
        alerts: [],
        status: 'active',
        lastActivity: new Date(),
        createdAt: new Date('2024-02-20'),
    },
    {
        id: '3',
        name: 'Dorothy Martinez',
        email: 'dorothy.m@email.com',
         password:'password',
        phone: '+1 234-567-8905',
        address: '789 Pine Road, Springfield, IL 62703',
        dateOfBirth: '1942-11-08',
        medicalInfo: 'Osteoporosis, Mild cognitive impairment',
        emergencyContact: 'Lisa Martinez (Daughter)',
        emergencyPhone: '+1 234-567-8906',
        alerts: [],
        status: 'active',
        lastActivity: new Date(),
        createdAt: new Date('2024-03-10'),
    },
    {
        id: '4',
        name: 'Dorothde data',
        email: 'data.m@email.com',
         password:'password',
        phone: '+1 234-567-8905',
        address: '789 Pine Road, Springfield, IL 62703',
        dateOfBirth: '1942-11-08',
        medicalInfo: 'Osteoporosis, Mild cognitive impairment',
        emergencyContact: 'Lisa Martinez (Daughter)',
        emergencyPhone: '+1 234-567-8906',
        alerts: [],
        status: 'active',
        lastActivity: new Date(),
        createdAt: new Date('2024-03-10'),
    },
    {
        id: '5',
        name: 'different user',
        email: 'different.m@email.com',
         password:'password',
        phone: '+1 234-567-8905',
        address: '789 Pine Road, Springfield, IL 62703',
        dateOfBirth: '1942-11-08',
        medicalInfo: 'Osteoporosis, Mild cognitive impairment',
        emergencyContact: 'Lisa Martinez (Daughter)',
        emergencyPhone: '+1 234-567-8906',
        alerts: [],
        status: 'active',
        lastActivity: new Date(),
        createdAt: new Date('2024-03-10'),
    },
];

let reminders: Reminder[] = [
    {
        id: '1',
        title: 'Morning Medication',
        description: 'Take blood pressure medication',
        dateTime: new Date(Date.now() + 3600000),
        seniorId: '1',
        seniorName: 'Margaret Johnson',
        repeat: 'daily',
        isCompleted: false,
        createdBy: 'admin',
        createdAt: new Date(),
    },
    {
        id: '2',
        title: 'Doctor Appointment',
        description: 'Cardiology checkup at City Hospital',
        dateTime: new Date(Date.now() + 86400000 * 2),
        seniorId: '2',
        seniorName: 'Robert Williams',
        repeat: 'none',
        isCompleted: false,
        createdBy: 'admin',
        createdAt: new Date(),
    },
];

let logs: Log[] = [
    {
        id: '1',
        action: 'login',
        userId: 'admin1',
        userName: 'Admin User',
        userRole: 'admin',
        description: 'Admin logged in',
        timestamp: new Date(),
    },
];

// Senior API functions
export const getSeniors = async (): Promise<Senior[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...seniors]), 300);
    });
};

export const getSeniorById = async (id: string): Promise<Senior | null> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const senior = seniors.find((s) => s.id === id);
            resolve(senior || null);
        }, 300);
    });
};

export const createSenior = async (data: SeniorFormData): Promise<Senior> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newSenior: Senior = {
                ...data,
                id: Date.now().toString(),
                alerts: [],
                status: 'active',
                createdAt: new Date(),
            };
            seniors.push(newSenior);
            resolve(newSenior);
        }, 300);
    });
};

export const updateSenior = async (id: string, data: Partial<SeniorFormData>): Promise<Senior | null> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = seniors.findIndex((s) => s.id === id);
            if (index !== -1) {
                seniors[index] = { ...seniors[index], ...data };
                resolve(seniors[index]);
            } else {
                resolve(null);
            }
        }, 300);
    });
};

export const deleteSenior = async (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = seniors.findIndex((s) => s.id === id);
            if (index !== -1) {
                seniors.splice(index, 1);
                resolve(true);
            } else {
                resolve(false);
            }
        }, 300);
    });
};

// Reminder API functions
export const getReminders = async (): Promise<Reminder[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...reminders]), 300);
    });
};

export const getRemindersBySeniorId = async (seniorId: string): Promise<Reminder[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const seniorReminders = reminders.filter((r) => r.seniorId === seniorId);
            resolve(seniorReminders);
        }, 300);
    });
};

export const createReminder = async (data: ReminderFormData): Promise<Reminder> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const senior = seniors.find((s) => s.id === data.seniorId);
            const newReminder: Reminder = {
                ...data,
                id: Date.now().toString(),
                dateTime: new Date(data.dateTime),
                seniorName: senior?.name || 'Unknown',
                isCompleted: false,
                createdBy: 'admin',
                createdAt: new Date(),
            };
            reminders.push(newReminder);
            resolve(newReminder);
        }, 300);
    });
};

export const updateReminder = async (id: string, data: Partial<ReminderFormData>): Promise<Reminder | null> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = reminders.findIndex((r) => r.id === id);
            if (index !== -1) {
                const { dateTime, ...rest } = data;
                const updatedData: Partial<Reminder> = { ...rest };
                if (dateTime) {
                    updatedData.dateTime = new Date(dateTime);
                }
                reminders[index] = { ...reminders[index], ...updatedData };
                resolve(reminders[index]);
            } else {
                resolve(null);
            }
        }, 300);
    });
};

export const deleteReminder = async (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = reminders.findIndex((r) => r.id === id);
            if (index !== -1) {
                reminders.splice(index, 1);
                resolve(true);
            } else {
                resolve(false);
            }
        }, 300);
    });
};

// Log API functions
export const getLogs = async (): Promise<Log[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...logs].reverse()), 300);
    });
};

export const addLog = async (log: Omit<Log, 'id' | 'timestamp'>): Promise<Log> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newLog: Log = {
                ...log,
                id: Date.now().toString(),
                timestamp: new Date(),
            };
            logs.push(newLog);
            resolve(newLog);
        }, 100);
    });
};

// Dashboard API functions
export const getDashboardStats = async (): Promise<DashboardStats> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const stats: DashboardStats = {
                totalSeniors: seniors.length,
                activeSeniors: seniors.filter((s) => s.status === 'active').length,
                pendingReminders: reminders.filter((r) => !r.isCompleted && new Date(r.dateTime) > new Date()).length,
                completedReminders: reminders.filter((r) => r.isCompleted).length,
                helpRequests: 3, // Mock data
                medicationsTaken: 45, // Mock data
            };
            resolve(stats);
        }, 300);
    });
};
