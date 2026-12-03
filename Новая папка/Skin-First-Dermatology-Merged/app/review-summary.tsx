import { formatKZT } from '@/utils/currency';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { doctors, services } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function ReviewSummary() {
  const { doctorId, date, time, service } = useLocalSearchParams<{
    doctorId?: string;
    date?: string;
    time?: string;
    service?: string;
  }>();
  const r = useRouter();
  const { user, paymentMethod } = useApp();
  const d = doctors.find(x => x.id === doctorId) || doctors[0];
  const chosenDate = date || 'Сегодня';
  const chosenTime = time || '10:30';
  const chosenService = service || services[0];

  return (
    <Screen>
      <TopBar title="Подтверждение записи" />
      <View style={s.docCard}>
        <View style={[s.avatar, { backgroundColor: d.color }]}>
          <Text style={s.initials}>{d.initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{d.name}</Text>
          <Text style={s.muted}>{d.specialty}</Text>
          <Text style={s.rating}>⭐ {d.rating} ({d.reviews} отзывов)</Text>
        </View>
      </View>

      <View style={s.card}>
        <View style={s.row}>
          <Text style={s.label}>Пациент</Text>
          <Text style={s.value}>{user?.fullName || 'Гость'}</Text>
        </View>
        <View style={s.row}>
          <Text style={s.label}>Дата и время</Text>
          <Text style={s.value}>{chosenDate} · {chosenTime}</Text>
        </View>
        <View style={s.row}>
          <Text style={s.label}>Услуга</Text>
          <Text style={s.value}>{chosenService}</Text>
        </View>
        <View style={s.row}>
          <Text style={s.label}>Способ оплаты</Text>
          <Text style={s.value}>{paymentMethod}</Text>
        </View>
        <View style={s.divider} />
        <View style={s.row}>
          <Text style={s.totalLabel}>Итого к оплате</Text>
          <Text style={s.totalValue}>{formatKZT(d.price)}</Text>
        </View>
      </View>

      <Button
        title="Перейти к оплате"
        onPress={() =>
          r.push({
            pathname: '/payment',
            params: { doctorId: d.id, date: chosenDate, time: chosenTime, service: chosenService },
          })
        }
      />
      <Button title="Изменить параметры" variant="secondary" onPress={() => r.back()} />
    </Screen>
  );
}

const s = StyleSheet.create({
  docCard: { backgroundColor: 'white', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14, borderWidth: 1, borderColor: '#EDF1FB' },
  avatar: { width: 64, height: 68, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 20, fontWeight: '800', color: '#53627D' },
  name: { fontSize: 15, fontWeight: '800', color: theme.ink },
  muted: { fontSize: 12, color: theme.muted, marginTop: 3 },
  rating: { fontSize: 12, color: theme.blue, fontWeight: '700', marginTop: 5 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: '#EDF1FB' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  label: { fontSize: 12, color: theme.muted },
  value: { fontSize: 13, fontWeight: '700', color: theme.ink, textAlign: 'right', flex: 1 },
  divider: { height: 1, backgroundColor: theme.line, marginVertical: 6, marginBottom: 14 },
  totalLabel: { fontSize: 14, fontWeight: '800', color: theme.ink },
  totalValue: { fontSize: 18, fontWeight: '800', color: theme.blue },
});
