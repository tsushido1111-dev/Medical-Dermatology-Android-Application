import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Account, Appointment, ChatMessage, DoctorReview, NotificationPrefs, User } from '@/types';
import { storage } from '@/services/storage';

type AppContextValue = {
  user: User | null;
  loading: boolean;
  appointments: Appointment[];
  favorites: string[];
  favoriteServices: string[];
  notifications: NotificationPrefs;
  reviews: DoctorReview[];
  chatMessages: ChatMessage[];
  paymentMethod: string;
  register: (account: Account) => Promise<void>;
  login: (identifier: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  addAppointment: (appointment: Appointment) => Promise<void>;
  updateAppointment: (appointment: Appointment) => Promise<void>;
  toggleFavorite: (id: string) => void;
  toggleFavoriteService: (serviceName: string) => void;
  updateNotifications: (value: NotificationPrefs) => void;
  addReview: (review: DoctorReview, appointmentId?: string) => Promise<void>;
  sendChatMessage: (text: string) => Promise<void>;
  setPaymentMethod: (method: string) => Promise<void>;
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
  const [favoriteServices, setFavoriteServices] = useState<string[]>([]);
  const [reviews, setReviews] = useState<DoctorReview[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [paymentMethod, setPaymentMethodState] = useState<string>('Банковская карта');
  const [notifications, setNotifications] = useState<NotificationPrefs>({
    general: true, sound: true, callSound: true, vibration: false, offers: false, payments: true, discounts: false, cashback: true,
  });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [session, savedAppointments, savedFavorites, savedFavServices, savedNotifications, savedReviews, savedChat, savedPay] = await Promise.all([
          storage.getSession(),
          storage.getAppointments(),
          storage.getFavorites(),
          storage.getFavoriteServices(),
          storage.getNotifications(),
          storage.getReviews(),
          storage.getChat(),
          storage.getPaymentMethod(),
        ]);
        if (!mounted) return;
        setUser(session);
        setAppointments(savedAppointments);
        setFavorites(savedFavorites);
        setFavoriteServices(savedFavServices);
        setNotifications(savedNotifications);
        setReviews(savedReviews);
        setChatMessages(savedChat);
        setPaymentMethodState(savedPay);
      } catch (error) {
        console.warn('Skin First: ошибка инициализации', error);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const register = async (account: Account) => {
    const accounts = await storage.getAccounts();
    const cleanEmail = normalizeEmail(account.email);
    const cleanPhone = normalizePhone(account.phone);
    if (accounts.some(item => normalizeEmail(item.email) === cleanEmail)) {
      throw new Error('Пользователь с такой почтой уже зарегистрирован.');
    }
    if (cleanPhone && accounts.some(item => normalizePhone(item.phone) === cleanPhone)) {
      throw new Error('Пользователь с таким номером телефона уже зарегистрирован.');
    }
    const normalized: Account = { ...account, email: cleanEmail, phone: account.phone.trim() };
    await storage.saveAccounts([...accounts, normalized]);
    const { password: _password, ...profile } = normalized;
    setUser(profile);
    await storage.saveSession(profile);
  };

  const login = async (identifier: string, password: string) => {
    const accounts = await storage.getAccounts();
    const cleanEmail = normalizeEmail(identifier);
    const cleanPhone = normalizePhone(identifier);
    const found = accounts.find(item => {
      const emailMatch = normalizeEmail(item.email) === cleanEmail;
      const phoneMatch = cleanPhone.length >= 10 && normalizePhone(item.phone) === cleanPhone;
      return (emailMatch || phoneMatch) && item.password === password;
    });
    if (!found) return false;
    const { password: _password, ...profile } = found;
    setUser(profile);
    await storage.saveSession(profile);
    return true;
  };

  const logout = async () => {
    setUser(null);
    await storage.saveSession(null);
  };

  const updateUser = async (updated: User) => {
    setUser(updated);
    await storage.saveSession(updated);
    const accounts = await storage.getAccounts();
    const next = accounts.map(item => item.id === updated.id ? { ...item, ...updated } : item);
    await storage.saveAccounts(next);
  };

  const addAppointment = async (appointment: Appointment) => {
    const next = [appointment, ...appointments];
    setAppointments(next);
    await storage.saveAppointments(next);
  };

  const updateAppointment = async (appointment: Appointment) => {
    const next = appointments.map(item => item.id === appointment.id ? appointment : item);
    setAppointments(next);
    await storage.saveAppointments(next);
  };

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    setFavorites(next);
    void storage.saveFavorites(next);
  };

  const toggleFavoriteService = (serviceName: string) => {
    const next = favoriteServices.includes(serviceName)
      ? favoriteServices.filter(item => item !== serviceName)
      : [...favoriteServices, serviceName];
    setFavoriteServices(next);
    void storage.saveFavoriteServices(next);
  };

  const addReview = async (review: DoctorReview, appointmentId?: string) => {
    const nextReviews = [review, ...reviews];
    setReviews(nextReviews);
    await storage.saveReviews(nextReviews);
    if (appointmentId) {
      const nextAppts = appointments.map(a => a.id === appointmentId ? { ...a, reviewed: true } : a);
      setAppointments(nextAppts);
      await storage.saveAppointments(nextAppts);
    }
  };

  const sendChatMessage = async (text: string) => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const userMsg: ChatMessage = { id: `m-${Date.now()}`, sender: 'user', text: text.trim(), time };
    const replyMsg: ChatMessage = {
      id: `m-${Date.now() + 1}`,
      sender: 'clinic',
      text: 'Спасибо за обращение! Администратор клиники Skin First получил ваш вопрос и ответит в ближайшее время.',
      time,
    };
    const next = [...chatMessages, userMsg, replyMsg];
    setChatMessages(next);
    await storage.saveChat(next);
  };

  const setPaymentMethod = async (method: string) => {
    setPaymentMethodState(method);
    await storage.savePaymentMethod(method);
  };

  const updateNotifications = (value: NotificationPrefs) => {
    setNotifications(value);
    void storage.saveNotifications(value);
  };

  const value = useMemo(() => ({
    user, loading, appointments, favorites, favoriteServices, notifications, reviews, chatMessages, paymentMethod,
    register, login, logout, updateUser, addAppointment, updateAppointment, toggleFavorite, toggleFavoriteService,
    updateNotifications, addReview, sendChatMessage, setPaymentMethod,
  }), [user, loading, appointments, favorites, favoriteServices, notifications, reviews, chatMessages, paymentMethod]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useApp() {
  const value = useContext(Context);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
