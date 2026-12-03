import React, { useState } from 'react';
import { Alert, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { InputField } from '@/components/InputField';
import { Button } from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';
import { Account } from '@/types';

function formatBirthInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}
function formatFullName(value: string): string {
  return value.replace(/[^a-zA-Zа-яА-ЯёЁ\s'-]/g, '').replace(/\s+/g, ' ').replace(/(^|[\s'-])[a-zа-яё]/g, m => m.toUpperCase());
}
function normalizeBirthDate(value: string): string | null {
  const input = value.trim();
  const match = input.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]), month = Number(match[2]), year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  if (date > new Date() || year < 1900) return null;
  return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
}

export default function Signup() {
  const router = useRouter();
  const { register } = useApp();
  const [fullName, setName] = useState(''); const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(''); const [birthDate, setBirth] = useState('');
  const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState(''); const [busy, setBusy] = useState(false);

  const submit = async () => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const normalizedDate = normalizeBirthDate(birthDate);
    if (fullName.trim().split(/\s+/).length < 2) { Alert.alert('Укажите имя и фамилию', 'Введите полное имя, например: Иван Иванов.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) { Alert.alert('Проверьте почту', 'Введите действительный адрес электронной почты.'); return; }
    if (cleanPhone.replace(/\D/g, '').length < 10) { Alert.alert('Проверьте номер', 'Введите номер телефона полностью, включая код страны.'); return; }
    if (!normalizedDate) { Alert.alert('Проверьте дату рождения', 'Введите 8 цифр: день, месяц и год. Разделители добавятся автоматически.'); return; }
    if (password.length < 8) { Alert.alert('Слишком короткий пароль', 'Пароль должен содержать минимум 8 символов.'); return; }
    if (password !== confirm) { Alert.alert('Пароли не совпадают', 'Повторите пароль точно так же, как в первом поле.'); return; }
    setBusy(true);
    try {
      const account: Account = { id: `${Date.now()}`, fullName: fullName.trim(), email: cleanEmail, phone: cleanPhone, birthDate: normalizedDate, password };
      await register(account);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Не удалось создать аккаунт', error instanceof Error ? error.message : 'Проверьте подключение и попробуйте ещё раз.');
    } finally { setBusy(false); }
  };

  return <Screen><TopBar title="Новый аккаунт"/><Text style={styles.sub}>Заполните данные, чтобы создать личный профиль Skin First.</Text>
    <InputField label="Полное имя" value={fullName} onChangeText={value => setName(formatFullName(value))} placeholder="Имя и фамилия" autoCapitalize="words" returnKeyType="next"/>
    <InputField label="Электронная почта" value={email} onChangeText={setEmail} placeholder="example@email.com" keyboardType="email-address" autoCapitalize="none"/>
    <InputField label="Номер телефона" value={phone} onChangeText={setPhone} placeholder="+7 777 000 00 00" keyboardType="phone-pad"/>
    <InputField label="Дата рождения" value={birthDate} onChangeText={value => setBirth(formatBirthInput(value))} placeholder="ДДММГГГГ" keyboardType="number-pad" maxLength={10}/>
    <InputField label="Пароль" value={password} onChangeText={setPassword} placeholder="Минимум 8 символов" secureTextEntry autoCapitalize="none"/>
    <InputField label="Подтвердите пароль" value={confirm} onChangeText={setConfirm} placeholder="Повторите пароль" secureTextEntry autoCapitalize="none"/>
    <Text style={styles.hint}>После успешной регистрации вы автоматически попадёте в приложение. Аккаунт сохраняется на этом устройстве.</Text>
    <Button title="Создать аккаунт" onPress={submit} loading={busy}/>
    <TouchableOpacity onPress={() => router.push('/(auth)/login')}><Text style={styles.link}>Уже есть аккаунт? Войти</Text></TouchableOpacity>
  </Screen>;
}
const styles = StyleSheet.create({ sub: { color: theme.muted, fontSize: 13, marginBottom: 2 }, hint: { fontSize: 11, color: theme.muted, marginTop: 12, lineHeight: 17 }, link: { textAlign: 'center', color: theme.blue, fontWeight: '700', marginTop: 20, marginBottom: 20 } });
