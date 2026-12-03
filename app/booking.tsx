import { formatKZT } from '@/utils/currency';
import React, { useMemo, useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { doctors, services } from '@/data/doctors';
import { theme } from '@/constants/theme';

const times = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
const MONTHS_SHORT = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
const MONTHS_FULL = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

export default function Booking() {
  const { doctorId, prefillService } = useLocalSearchParams<{ doctorId: string; prefillService?: string }>();
  const r = useRouter();
  const d = doctors.find(x => x.id === doctorId) || doctors[0];
  const initialService = prefillService && services.includes(prefillService) ? prefillService : services[0];

  const days = useMemo(() => {
    const baseDate = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + i);
      return {
        key: dt.toISOString().slice(0, 10),
        dayNum: dt.getDate(),
        monthShort: MONTHS_SHORT[dt.getMonth()],
        fullLabel: `${dt.getDate()} ${MONTHS_FULL[dt.getMonth()]} ${dt.getFullYear()}`,
      };
    });
  }, []);

  const [selectedDayKey, setSelectedDayKey] = useState(days[0].key);
  const [time, setTime] = useState('10:30');
  const [service, setService] = useState(initialService);

  const chosenDay = days.find(x => x.key === selectedDayKey) || days[0];

  return (
    <Screen>
      <TopBar title="Запись на приём" />
      <Text style={s.heading}>{d.name}</Text>
      <Text style={s.muted}>{d.specialty} · {formatKZT(d.price)}</Text>
      <Text style={s.section}>Выберите дату</Text>
      <View style={s.days}>
        {days.map(item => {
          const active = item.key === selectedDayKey;
          return (
            <TouchableOpacity key={item.key} onPress={() => setSelectedDayKey(item.key)} style={[s.day, active && s.selected]}>
              <Text style={{ color: active ? 'white' : theme.ink, fontWeight: '800' }}>{item.dayNum}</Text>
              <Text style={{ fontSize: 9, color: active ? 'white' : theme.muted }}>{item.monthShort}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={s.section}>Доступное время</Text>
      <View style={s.times}>
        {times.map(t => (
          <TouchableOpacity key={t} onPress={() => setTime(t)} style={[s.time, time === t && s.selected]}>
            <Text style={{ color: time === t ? 'white' : theme.blue, fontWeight: '700' }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={s.section}>Услуга</Text>
      {services.map(x => (
        <TouchableOpacity key={x} onPress={() => setService(x)} style={s.service}>
          <Text style={{ color: theme.ink, fontSize: 12 }}>{x}</Text>
          <Text style={{ color: theme.blue }}>{service === x ? '●' : '○'}</Text>
        </TouchableOpacity>
      ))}
      <Button
        title="Сводка записи"
        onPress={() => r.push({ pathname: '/review-summary', params: { doctorId: d.id, date: chosenDay.fullLabel, time, service } })}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  heading: { fontSize: 17, fontWeight: '800', color: theme.ink },
  muted: { fontSize: 12, color: theme.muted, marginTop: 5 },
  section: { fontSize: 16, fontWeight: '800', color: theme.ink, marginTop: 22, marginBottom: 12 },
  days: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { backgroundColor: 'white', borderRadius: 12, padding: 10, alignItems: 'center', minWidth: 39 },
  selected: { backgroundColor: theme.blue },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  time: { width: '30%', padding: 12, alignItems: 'center', backgroundColor: 'white', borderRadius: 10, borderWidth: 1, borderColor: '#DDE6FF' },
  service: { backgroundColor: 'white', borderRadius: 12, padding: 14, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between' },
});
