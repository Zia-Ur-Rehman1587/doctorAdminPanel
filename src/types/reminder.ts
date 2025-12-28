export type ReminderRepeat = 'none' | 'daily' | 'weekly' | 'monthly';

export interface Reminder {
  id: string;
  title: string;
  description: string;
  dateTime: Date;
  seniorId: string;
  seniorName: string;
  repeat: ReminderRepeat;
  isCompleted: boolean;
  createdBy: string;
  createdAt: Date;
}

export interface ReminderFormData {
  title: string;
  description: string;
  dateTime: string;
  seniorId: string;
  repeat: ReminderRepeat;
}
