import React, { useState } from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/Screen";
import { TopBar } from "@/components/TopBar";
import { InputField } from "@/components/InputField";
import { Button } from "@/components/Button";
import { useApp } from "@/context/AppContext";
import { theme } from "@/constants/theme";

function formatBirthInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function normalizeBirthDate(value: string): string | null {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  if (date > new Date() || year < 1900) return null;
  return `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`;
}

export default function Signup() {
  const router = useRouter();
  const { register } = useApp();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setErrorMsg("");
    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanBirth = normalizeBirthDate(birthDate);

    if (cleanName.length < 2) {
      setErrorMsg("Введите полное имя (минимум 2 символа).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Введите корректный адрес электронной почты.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Введите корректный номер телефона (минимум 10 цифр).");
      return;
    }
    if (!cleanBirth) {
      setErrorMsg("Введите дату рождения в формате ДД/ММ/ГГГГ (например, 01/01/2000).");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("Пароль должен содержать минимум 8 символов.");
      return;
    }
    if (password !== confirm) {
      setErrorMsg("Пароли не совпадают.");
      return;
    }

    setBusy(true);
    try {
      await register({
        id: `u-${Date.now()}`,
        fullName: cleanName,
        email: cleanEmail,
        phone: phone.trim(),
        birthDate: cleanBirth,
        password,
      });
      router.replace("/(tabs)");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Не удалось создать аккаунт.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <TopBar title="Регистрация" />
      <Text style={s.title}>Создать аккаунт</Text>
      <Text style={s.sub}>Заполните данные для входа в Skin First</Text>

      <InputField label="Полное имя" value={fullName} onChangeText={setFullName} placeholder="Иван Иванов" />
      <InputField label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" keyboardType="email-address" autoCapitalize="none" />
      <InputField label="Номер телефона" value={phone} onChangeText={setPhone} placeholder="+7 777 000 00 00" keyboardType="phone-pad" />
      <InputField label="Дата рождения" value={birthDate} onChangeText={v => setBirthDate(formatBirthInput(v))} placeholder="ДД/ММ/ГГГГ" keyboardType="number-pad" maxLength={10} />
      <InputField label="Пароль" value={password} onChangeText={setPassword} placeholder="Минимум 8 символов" secureTextEntry autoCapitalize="none" />
      <InputField label="Подтвердите пароль" value={confirm} onChangeText={setConfirm} placeholder="Повторите пароль" secureTextEntry autoCapitalize="none" />

      {errorMsg ? <Text style={s.error}>{errorMsg}</Text> : null}

      <Button title="Создать аккаунт" onPress={submit} loading={busy} />
      <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
        <Text style={s.link}>Уже есть аккаунт? Войти</Text>
      </TouchableOpacity>
    </Screen>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "800", color: theme.ink, marginTop: 12 },
  sub: { fontSize: 13, color: theme.muted, marginTop: 4, marginBottom: 4 },
  error: { color: theme.red, fontSize: 12, fontWeight: "700", marginTop: 12, lineHeight: 18 },
  link: { textAlign: "center", color: theme.blue, fontWeight: "700", marginTop: 20, marginBottom: 24 },
});
