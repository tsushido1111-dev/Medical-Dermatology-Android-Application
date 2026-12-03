import AsyncStorage from '@react-native-async-storage/async-storage';
import { Account, Appointment, ChatMessage, DoctorReview, NotificationPrefs, User } from '@/types';

const KEYS = {
  accounts: 'sf_accounts_v2',
  session: 'sf_session_v2',
  appointments: 'sf_appointments_v2',
  favorites: 'sf_favorites_v2',
  favoriteServices: 'sf_favorite_services_v2',
  notifications: 'sf_notifications_v2',
  reviews: 'sf_reviews_v2',
  chat: 'sf_chat_v2',
  paymentMethod: 'sf_payment_method_v2',
};

async function read<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`Skin First: ошибка чтения ${key}`, error);
    return fallback;
  }
}

async function write<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

const defaultNotifications: NotificationPrefs = {
  general: true,
  sound: true,
  callSound: true,
  vibration: false,
  offers: false,
  payments: true,
  discounts: false,
  cashback: true,
};

const defaultChat: ChatMessage[] = [
  { id: 'm1', sender: 'clinic', text: 'Здравствуйте! Чем можем помочь?', time: '09:41' },
];

export const storage = {
  getAccounts: () => read<Account[]>(KEYS.accounts, []),
  saveAccounts: (value: Account[]) => write(KEYS.accounts, value),
  getSession: () => read<User | null>(KEYS.session, null),
  saveSession: (value: User | null) => value ? write(KEYS.session, value) : AsyncStorage.removeItem(KEYS.session),
  getAppointments: () => read<Appointment[]>(KEYS.appointments, []),
  saveAppointments: (value: Appointment[]) => write(KEYS.appointments, value),
  getFavorites: () => read<string[]>(KEYS.favorites, []),
  saveFavorites: (value: string[]) => write(KEYS.favorites, value),
  getFavoriteServices: () => read<string[]>(KEYS.favoriteServices, []),
  saveFavoriteServices: (value: string[]) => write(KEYS.favoriteServices, value),
  getNotifications: () => read<NotificationPrefs>(KEYS.notifications, defaultNotifications),
  saveNotifications: (value: NotificationPrefs) => write(KEYS.notifications, value),
  getReviews: () => read<DoctorReview[]>(KEYS.reviews, []),
  saveReviews: (value: DoctorReview[]) => write(KEYS.reviews, value),
  getChat: () => read<ChatMessage[]>(KEYS.chat, defaultChat),
  saveChat: (value: ChatMessage[]) => write(KEYS.chat, value),
  getPaymentMethod: () => read<string>(KEYS.paymentMethod, 'Банковская карта'),
  savePaymentMethod: (value: string) => write(KEYS.paymentMethod, value),
};
