export type User = { id: string; fullName: string; email: string; phone: string; birthDate: string };
export type Account = User & { password: string };
export type AppointmentStatus = 'Предстоящая' | 'Подтверждена' | 'Завершена' | 'Отменена';
export type Appointment = {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  service: string;
  date: string;
  time: string;
  price: number;
  status: AppointmentStatus;
};
export type NotificationPrefs = {
  general: boolean;
  sound: boolean;
  callSound: boolean;
  vibration: boolean;
  offers: boolean;
  payments: boolean;
  discounts: boolean;
  cashback: boolean;
};

export type Doctor = {
  id: string;
  name: string;
  initials: string;
  color: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: string;
  about: string;
  price: number;
  bio?: string;
};

export type NoticeSettings = {
  appointment: boolean;
  reminders: boolean;
  promotions: boolean;
  news: boolean;
  push: boolean;
  email: boolean;
  sound: boolean;
  vibration: boolean;
};
