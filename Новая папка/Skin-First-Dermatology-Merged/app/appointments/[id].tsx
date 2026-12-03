import { formatKZT } from '@/utils/currency';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View, TextInput, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

const REASONS = [
  'Изменились планы',
  'Выбрал другое время или дату',
  'Нашёл другого специалиста',
  'Проблемы с транспортом',
  'Другая причина',
];

export default function AppointmentDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = useRouter();
  const { appointments, updateAppointment } = useApp();
  const a = appointments.find(x => x.id === id);

  const [cancelling, setCancelling] = useState(false);
  const [selectedReason, setSelectedReason] = useState(REASONS[0]);
  const [customReason, setCustomReason] = useState('');

  if (!a) {
    return (
      <Screen>
        <TopBar title="Запись" />
        <Text style={{ color: theme.muted }}>Запись не найдена.</Text>
      </Screen>
    );
  }

  const confirmCancel = async () => {
    const finalReason = selectedReason === 'Другая причина' && customReason.trim()
      ? customReason.trim()
      : selectedReason;
    await updateAppointment({ ...a, status: 'Отменена', cancelReason: finalReason });
    Alert.alert('Запись отменена', 'Статус записи обновлён.');
    r.back();
  };

  return (
    <Screen>
      <TopBar title="Детали записи" />
      <View style={s.card}>
        <Text style={s.name}>{a.doctorName}</Text>
        <Text style={s.line}>{a.specialty}</Text>
        <Text style={s.heading}>Дата и время</Text>
        <Text style={s.line}>{a.date} · {a.time}</Text>
        <Text style={s.heading}>Услуга</Text>
        <Text style={s.line}>{a.service}</Text>
        <Text style={s.heading}>Стоимость</Text>
        <Text style={s.price}>{formatKZT(a.price)}</Text>
        <Text style={s.heading}>Статус</Text>
        <Text style={s.line}>{a.status}</Text>
        {a.cancelReason ? (
          <>
            <Text style={s.heading}>Причина отмены</Text>
            <Text style={[s.line, { color: theme.red }]}>{a.cancelReason}</Text>
          </>
        ) : null}
      </View>

      {a.status === 'Предстоящая' && !cancelling && (
        <>
          <Button
            title="Отменить запись"
            variant="danger"
            onPress={() => setCancelling(true)}
          />
          <Button
            title="Написать врачу в чат"
            variant="secondary"
            onPress={() => r.push({ pathname: '/chat', params: { doctorName: a.doctorName } })}
          />
        </>
      )}

      {cancelling && (
        <View style={s.cancelBox}>
          <Text style={s.cancelTitle}>Укажите причину отмены</Text>
          {REASONS.map(reason => (
            <TouchableOpacity key={reason} onPress={() => setSelectedReason(reason)} style={s.reasonRow}>
              <Text style={{ color: theme.blue, fontSize: 16 }}>{selectedReason === reason ? '●' : '○'}</Text>
              <Text style={s.reasonText}>{reason}</Text>
            </TouchableOpacity>
          ))}
          {selectedReason === 'Другая причина' && (
            <TextInput
              style={s.input}
              value={customReason}
              onChangeText={setCustomReason}
              placeholder="Опишите причину отмены..."
              placeholderTextColor={theme.muted}
              multiline
            />
          )}
          <Button title="Подтвердить отмену" variant="danger" onPress={confirmCancel} />
          <Button title="Назад" variant="secondary" onPress={() => setCancelling(false)} />
        </View>
      )}

      {a.status !== 'Отменена' && (
        <Button
          title="Оставить отзыв"
          variant="outline"
          onPress={() => r.push({ pathname: '/review', params: { doctorId: a.doctorId, appointmentId: a.id } })}
        />
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 16, padding: 18, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: '800', color: theme.ink },
  line: { fontSize: 13, color: theme.muted, marginTop: 6 },
  heading: { fontSize: 13, fontWeight: '800', color: theme.ink, marginTop: 16 },
  price: { fontSize: 20, color: theme.blue, fontWeight: '800', marginTop: 6 },
  cancelBox: { backgroundColor: 'white', borderRadius: 16, padding: 18, marginTop: 12 },
  cancelTitle: { fontSize: 16, fontWeight: '800', color: theme.ink, marginBottom: 12 },
  reasonRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9 },
  reasonText: { fontSize: 13, color: theme.ink },
  input: { backgroundColor: '#EEF2FF', borderRadius: 12, padding: 12, marginTop: 8, minHeight: 70, textAlignVertical: 'top', color: theme.ink },
});
