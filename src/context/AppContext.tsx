import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Account, Appointment, NotificationPrefs, User } from '@/types';
import { storage } from '@/services/storage';

type AppContextValue = {
  user: User | null; loading: boolean; appointments: Appointment[]; favorites: string[]; notifications: NotificationPrefs;
  register: (account: Account) => Promise<void>; login: (identifier: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>; updateUser: (user: User) => Promise<void>;
  addAppointment: (appointment: Appointment) => Promise<void>; updateAppointment: (appointment: Appointment) => Promise<void>;
  toggleFavorite: (id: string) => void; updateNotifications: (value: NotificationPrefs) => void;
};
const Context = createContext<AppContextValue | null>(null);

export const normalizeEmail = (value: string) => value.trim().toLowerCase();
export const normalizePhone = (value: string) => {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('8')) digits = `7${digits.slice(1)}`;
  return digits;
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationPrefs>({ general: true, sound: true, callSound: true, vibration: false, offers: false, payments: true, discounts: false, cashback: true });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [session, savedAppointments, savedFavorites, savedNotifications] = await Promise.all([
          storage.getSession(), storage.getAppointments(), storage.getFavorites(), storage.getNotifications(),
        ]);
        if (!mounted) return;
        setUser(session); setAppointments(savedAppointments); setFavorites(savedFavorites); setNotifications(savedNotifications);
      } catch (error) {
        console.warn('Skin First: не удалось загрузить локальные данные', error);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const register = async (account: Account) => {
    const accounts = await storage.getAccounts();
    const email = normalizeEmail(account.email);
    const phone = normalizePhone(account.phone);
    const exists = accounts.some(item => normalizeEmail(item.email) === email || normalizePhone(item.phone) === phone);
    if (exists) throw new Error('Аккаунт с такой почтой или номером уже существует. Попробуйте войти.');
    const cleanAccount: Account = { ...account, email, phone, fullName: account.fullName.trim(), birthDate: account.birthDate.trim() };
    await storage.saveAccounts([...accounts, cleanAccount]);
    // После успешной регистрации сразу создаём сессию — повторный ввод пароля не требуется.
    const { password: _password, ...profile } = cleanAccount;
    await storage.saveSession(profile);
    setUser(profile);
  };

  const login = async (identifier: string, password: string) => {
    const accounts = await storage.getAccounts();
    const value = identifier.trim();
    const email = normalizeEmail(value);
    const phone = normalizePhone(value);
    const account = accounts.find(item => normalizeEmail(item.email) === email || normalizePhone(item.phone) === phone);
    if (!account || account.password !== password) return false;
    const { password: _password, ...profile } = account;
    await storage.saveSession(profile);
    setUser(profile);
    return true;
  };

  const logout = async () => { await storage.saveSession(null); setUser(null); };
  const updateUser = async (updated: User) => {
    setUser(updated); await storage.saveSession(updated);
    const accounts = await storage.getAccounts();
    const index = accounts.findIndex(item => item.id === updated.id);
    if (index >= 0) { const next = [...accounts]; next[index] = { ...next[index], ...updated }; await storage.saveAccounts(next); }
  };
  const addAppointment = async (appointment: Appointment) => { const next = [appointment, ...appointments]; setAppointments(next); await storage.saveAppointments(next); };
  const updateAppointment = async (appointment: Appointment) => { const next = appointments.map(item => item.id === appointment.id ? appointment : item); setAppointments(next); await storage.saveAppointments(next); };
  const toggleFavorite = (id: string) => { const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id]; setFavorites(next); void storage.saveFavorites(next); };
  const updateNotifications = (value: NotificationPrefs) => { setNotifications(value); void storage.saveNotifications(value); };

  const value = useMemo(() => ({ user, loading, appointments, favorites, notifications, register, login, logout, updateUser, addAppointment, updateAppointment, toggleFavorite, updateNotifications }), [user, loading, appointments, favorites, notifications]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useApp() { const value = useContext(Context); if (!value) throw new Error('useApp must be used inside AppProvider'); return value; }
