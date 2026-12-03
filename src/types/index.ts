export type User = { id: string; fullName: string; email: string; phone: string; birthDate: string };
export type Account = User & { password: string };
export type AppointmentStatus = 'Предстоящая' | 'Завершена' | 'Отменена';
export type Appointment = { id: string; doctorId: string; doctorName: string; specialty: string; date: string; time: string; price: number; status: AppointmentStatus; service: string };
export type NotificationPrefs = { general: boolean; sound: boolean; callSound: boolean; vibration: boolean; offers: boolean; payments: boolean; discounts: boolean; cashback: boolean };
