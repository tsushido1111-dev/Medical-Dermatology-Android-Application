import React, { useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { DoctorCard } from '@/components/DoctorCard';
import { EmptyState } from '@/components/EmptyState';
import { doctors, services } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Favorites() {
  const { favorites, favoriteServices, toggleFavoriteService } = useApp();
  const [tab, setTab] = useState<'doctors' | 'services'>('doctors');
  const router = useRouter();

  const favDoctors = doctors.filter(d => favorites.includes(d.id));
  const favServices = services.filter(s => favoriteServices.includes(s));

  return (
    <Screen>
      <TopBar title="Избранное" back={false} />
      <View style={s.tabs}>
        <TouchableOpacity onPress={() => setTab('doctors')} style={[s.tab, tab === 'doctors' && s.activeTab]}>
          <Text style={[s.tabText, tab === 'doctors' && s.activeTabText]}>Врачи ({favDoctors.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('services')} style={[s.tab, tab === 'services' && s.activeTab]}>
          <Text style={[s.tabText, tab === 'services' && s.activeTabText]}>Услуги ({favServices.length})</Text>
        </TouchableOpacity>
      </View>

      {tab === 'doctors' ? (
        favDoctors.length ? (
          favDoctors.map(d => <DoctorCard key={d.id} doctor={d} />)
        ) : (
          <EmptyState title="Нет избранных врачей" subtitle="Нажмите на сердечко в карточке врача, чтобы сохранить специалиста" />
        )
      ) : favServices.length ? (
        favServices.map(srv => (
          <TouchableOpacity
            key={srv}
            style={s.serviceCard}
            onPress={() => router.push({ pathname: '/booking', params: { doctorId: 'olivia', prefillService: srv } })}
          >
            <View style={{ flex: 1 }}>
              <Text style={s.serviceTitle}>{srv}</Text>
              <Text style={s.serviceSub}>Консультация и индивидуальный план лечения</Text>
              <Text style={s.serviceLink}>Записаться на услугу ›</Text>
            </View>
            <TouchableOpacity onPress={() => toggleFavoriteService(srv)} style={s.heartBtn}>
              <Ionicons name="heart" size={18} color={theme.red} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))
      ) : (
        <EmptyState title="Нет избранных услуг" subtitle="Откройте раздел «Услуги клиники» и добавьте нужные направления" />
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  tabs: { flexDirection: 'row', backgroundColor: theme.pale, borderRadius: 24, padding: 4, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 20, alignItems: 'center' },
  activeTab: { backgroundColor: theme.blue },
  tabText: { fontSize: 13, fontWeight: '700', color: theme.blue },
  activeTabText: { color: 'white' },
  serviceCard: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#EDF1FB' },
  serviceTitle: { fontSize: 14, fontWeight: '800', color: theme.ink },
  serviceSub: { fontSize: 11, color: theme.muted, marginTop: 4 },
  serviceLink: { fontSize: 12, fontWeight: '700', color: theme.blue, marginTop: 8 },
  heartBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: theme.pale2, alignItems: 'center', justifyContent: 'center' },
});
