import { formatKZT } from '@/utils/currency';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { EmptyState } from '@/components/EmptyState';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Appointments() {
  const { appointments, updateAppointment } = useApp();
  const [filter, setFilter] = useState<'Предстоящая' | 'Завершена' | 'Отменена'>('Предстоящая');
  const r = useRouter();
  const filtered = appointments.filter(a => a.status === filter);

  return (
    <Screen>
      <TopBar title="Мои записи" back={false} />
      <View style={s.tabs}>
        {(['Предстоящая', 'Завершена', 'Отменена'] as const).map(x => {
          const count = appointments.filter(a => a.status === x).length;
          return (
            <TouchableOpacity key={x} onPress={() => setFilter(x)} style={[s.tab, filter === x && s.activeTab]}>
              <Text style={[s.tabText, filter === x && s.activeTabText]}>{x} ({count})</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {filtered.length ? (
        filtered.map(a => (
          <View key={a.id} style={s.card}>
            <TouchableOpacity onPress={() => r.push(`/appointments/${a.id}`)} activeOpacity={0.88}>
              <View style={s.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={s.name}>{a.doctorName}</Text>
                  <Text style={s.muted}>{a.specialty}</Text>
                </View>
                <Text style={[
                  s.badge,
                  a.status === 'Отменена' && s.badgeCancelled,
                  a.status === 'Завершена' && s.badgeComplete,
                ]}>
                  {a.status}
                </Text>
              </View>
              <Text style={s.service}>{a.service}</Text>
              <Text style={s.muted}>{a.date} · {a.time}</Text>
              {a.cancelReason ? <Text style={s.reason}>Причина отмены: {a.cancelReason}</Text> : null}
            </TouchableOpacity>

            <View style={s.bottom}>
              <Text style={s.price}>{formatKZT(a.price)}</Text>
              {a.status === 'Предстоящая' && (
                <View style={s.actions}>
                  <TouchableOpacity
                    style={s.secondaryPill}
                    onPress={() => void updateAppointment({ ...a, status: 'Завершена' })}
                  >
                    <Text style={s.secondaryPillText}>Завершить</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={s.dangerPill}
                    onPress={() => r.push(`/appointments/${a.id}`)}
                  >
                    <Text style={s.dangerPillText}>Отменить</Text>
                  </TouchableOpacity>
                </View>
              )}
              {a.status === 'Завершена' && (
                <View style={s.actions}>
                  <TouchableOpacity
                    style={s.secondaryPill}
                    onPress={() => r.push({ pathname: '/booking', params: { doctorId: a.doctorId, prefillService: a.service } })}
                  >
                    <Text style={s.secondaryPillText}>Повторить</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={s.primaryPill}
                    onPress={() => r.push({ pathname: '/review', params: { doctorId: a.doctorId, appointmentId: a.id } })}
                  >
                    <Text style={s.primaryPillText}>{a.reviewed ? 'Отзыв оставлен' : 'Оставить отзыв'}</Text>
                  </TouchableOpacity>
                </View>
              )}
              {a.status === 'Отменена' && (
                <TouchableOpacity
                  style={s.primaryPill}
                  onPress={() => r.push({ pathname: '/booking', params: { doctorId: a.doctorId, prefillService: a.service } })}
                >
                  <Text style={s.primaryPillText}>Записаться снова</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))
      ) : (
        <EmptyState
          title={`Нет записей в разделе «${filter}»`}
          subtitle="Выберите специалиста и запишитесь на приём в пару нажатий"
        />
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  tabs: { flexDirection: 'row', backgroundColor: theme.pale, borderRadius: 24, padding: 4, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 20, alignItems: 'center' },
  activeTab: { backgroundColor: theme.blue },
  tabText: { fontSize: 11, fontWeight: '700', color: theme.blue },
  activeTabText: { color: 'white' },
  card: { backgroundColor: 'white', borderRadius: 15, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#EDF1FB' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  name: { fontSize: 14, fontWeight: '800', color: theme.ink },
  service: { fontSize: 12, fontWeight: '600', color: theme.ink, marginTop: 8 },
  muted: { fontSize: 12, color: theme.muted, marginTop: 4 },
  reason: { fontSize: 11, color: theme.red, marginTop: 6 },
  badge: { fontSize: 10, color: theme.blue, backgroundColor: theme.pale, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, fontWeight: '700', overflow: 'hidden' },
  badgeComplete: { color: theme.green, backgroundColor: '#E6F7F1' },
  badgeCancelled: { color: theme.red, backgroundColor: '#FDECEC' },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.line },
  price: { color: theme.blue, fontWeight: '800', fontSize: 14 },
  actions: { flexDirection: 'row', gap: 8 },
  primaryPill: { backgroundColor: theme.blue, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 14 },
  primaryPillText: { color: 'white', fontSize: 11, fontWeight: '700' },
  secondaryPill: { backgroundColor: theme.pale, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 14 },
  secondaryPillText: { color: theme.blue, fontSize: 11, fontWeight: '700' },
  dangerPill: { backgroundColor: '#FDECEC', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 14 },
  dangerPillText: { color: theme.red, fontSize: 11, fontWeight: '700' },
});
