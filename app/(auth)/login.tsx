import React, { useState } from 'react';
import { Alert, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { InputField } from '@/components/InputField';
import { Button } from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';
export default function Login() {
  const router = useRouter(); const { login } = useApp();
  const [identifier, setIdentifier] = useState(''); const [password, setPassword] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (!identifier.trim() || !password) { Alert.alert('Заполните поля', 'Введите почту или номер телефона и пароль.'); return; }
    setBusy(true);
    try {
      const success = await login(identifier, password);
      if (success) router.replace('/(tabs)');
      else Alert.alert('Не удалось войти', 'Проверьте почту или номер телефона и пароль. Если аккаунта ещё нет, сначала зарегистрируйтесь на этом устройстве.');
    } catch (error) { Alert.alert('Ошибка входа', error instanceof Error ? error.message : 'Не удалось прочитать данные аккаунта.'); }
    finally { setBusy(false); }
  };
  return <Screen><TopBar title="Вход"/><Text style={styles.title}>С возвращением!</Text><Text style={styles.sub}>Войдите в свой аккаунт Skin First</Text>
    <InputField label="Email или номер телефона" value={identifier} onChangeText={setIdentifier} placeholder="example@email.com или +7..." autoCapitalize="none" keyboardType="email-address"/>
    <InputField label="Пароль" value={password} onChangeText={setPassword} secureTextEntry placeholder="Введите пароль" autoCapitalize="none"/>
    <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')}><Text style={styles.forgot}>Забыли пароль?</Text></TouchableOpacity>
    <Button title="Войти" onPress={submit} loading={busy}/>
    <TouchableOpacity onPress={() => router.push('/(auth)/signup')}><Text style={styles.link}>Нет аккаунта? Зарегистрироваться</Text></TouchableOpacity>
  </Screen>;
}
const styles = StyleSheet.create({ title: { fontSize: 27, fontWeight: '800', color: theme.ink, marginTop: 18 }, sub: { fontSize: 13, color: theme.muted, marginTop: 6 }, forgot: { color: theme.blue, textAlign: 'right', marginTop: 12, fontSize: 12, fontWeight: '600' }, link: { textAlign: 'center', color: theme.blue, fontWeight: '700', marginTop: 22, marginBottom: 20 } });
