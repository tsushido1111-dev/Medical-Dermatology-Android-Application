import AsyncStorage from '@react-native-async-storage/async-storage';
import { Account, Appointment, NotificationPrefs, User } from '@/types';
const KEYS = { accounts: 'sf_accounts_v2', session: 'sf_session_v2', appointments: 'sf_appointments_v2', favorites: 'sf_favorites_v2', notifications: 'sf_notifications_v2' };
async function read<T>(key: string, fallback: T): Promise<T> {
  try { const raw = await AsyncStorage.getItem(key); if (!raw) return fallback; return JSON.parse(raw) as T; }
  catch (error) { console.warn(`Skin First: ошибка чтения ${key}`, error); return fallback; }
}
async function write<T>(key: string, value: T): Promise<void> { await AsyncStorage.setItem(key, JSON.stringify(value)); }
const defaultNotifications: NotificationPrefs = { general: true, sound: true, callSound: true, vibration: false, offers: false, payments: true, discounts: false, cashback: true };
export const storage = {
  getAccounts: () => read<Account[]>(KEYS.accounts, []), saveAccounts: (value: Account[]) => write(KEYS.accounts, value),
  getSession: () => read<User | null>(KEYS.session, null), saveSession: (value: User | null) => value ? write(KEYS.session, value) : AsyncStorage.removeItem(KEYS.session),
  getAppointments: () => read<Appointment[]>(KEYS.appointments, []), saveAppointments: (value: Appointment[]) => write(KEYS.appointments, value),
  getFavorites: () => read<string[]>(KEYS.favorites, []), saveFavorites: (value: string[]) => write(KEYS.favorites, value),
  getNotifications: () => read<NotificationPrefs>(KEYS.notifications, defaultNotifications), saveNotifications: (value: NotificationPrefs) => write(KEYS.notifications, value),
};
