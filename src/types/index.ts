export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: string;
  reviews: number;
  price: number;
  color: string;
  initials: string;
  about: string;
  nextSlot: string;
};

export type Appointment = {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  price: number;
  status: "Подтверждена" | "Ожидает оплаты" | "Отменена";
};

export type NoticeSettings = {
  appointment: boolean;
  reminders: boolean;
  promotions: boolean;
  news: boolean;
  sound: boolean;
  vibration: boolean;
  email: boolean;
  push: boolean;
};
