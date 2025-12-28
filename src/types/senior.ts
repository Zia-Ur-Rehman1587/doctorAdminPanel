export interface Alert {
    id: string;
    type: 'medication' | 'appointment' | 'checkup' | 'emergency';
    message: string;
    severity: 'low' | 'medium' | 'high';
    createdAt: Date;
}

export interface Senior {
    id: string;
    name: string;
    email: string;
    password:string;
    phone: string;
    address: string;
    dateOfBirth: string;
    medicalInfo: string;
    emergencyContact: string;
    emergencyPhone: string;
    alerts: Alert[];
    status: 'active' | 'inactive';
    lastActivity?: Date;
    createdAt: Date;
}

export interface SeniorFormData {
    name: string;
    email: string;
    password:string;
    phone: string;
    address: string;
    dateOfBirth: string;
    medicalInfo: string;
    emergencyContact: string;
    emergencyPhone: string;
}
