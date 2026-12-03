import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { DoctorCard } from '@/components/DoctorCard';
import { SectionTitle } from '@/components/SectionTitle';
import { Button } from '@/components/Button';
import { doctors, services } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Home() {
  const r = useRouter();
  const { user, appointments } = useApp();
  const upcoming = appointments.find(a => a.status === 'Предстоящая');

  return (
    <Screen>
      <View style={s.top}>
        <View style={{ flex: 1 }}>
          <Text style={s.muted}>Добро пожаловать,</Text>
          <Text style={s.name}>{user?.fullName.split(' ')[0]} 👋</Text>
        </View>
        <View style={s.headerIcons}>
          <TouchableOpacity style={s.iconBtn} onPress={() => r.push('/notifications')}>
            <Ionicons name="notifications-outline" size={20} color={theme.blue} />
            <View style={s.dot} />
          </TouchableOpacity>
          <TouchableOpacity style={s.iconBtn} onPress={() => r.push('/chat')}>
            <Ionicons name="chatbubble-ellipses-outline" size={20} color={theme.blue} />
          </TouchableOpacity>
          <TouchableOpacity style={s.avatar} onPress={() => r.push('/(tabs)/profile')}>
            <Ionicons name="person-outline" size={20} color={theme.blue} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={s.search} onPress={() => r.push('/(tabs)/doctors')}>
        <Ionicons name="search-outline" size={18} color={theme.muted} />
        <Text style={{ color: theme.muted, marginLeft: 8 }}>Поиск врача, услуги или специализации</Text>
      </TouchableOpacity>

      <View style={s.banner}>
        <Text style={s.bannerTag}>SKIN FIRST CLINIC</Text>
        <Text style={s.bannerTitle}>Забота о коже —{'\n'}забота о себе</Text>
        <Text style={s.bannerSub}>Подберите специалиста и запишитесь на консультацию онлайн</Text>
        <Button title="Найти врача" onPress={() => r.push('/(tabs)/doctors')} style={{ alignSelf: 'flex-start', paddingHorizontal: 24 }} />
      </View>

      {upcoming ? (
        <>
          <SectionTitle title="Ближайшая запись" />
          <TouchableOpacity style={s.upcoming} onPress={() => r.push(`/appointments/${upcoming.id}`)}>
            <Text style={s.doc}>{upcoming.doctorName}</Text>
            <Text style={s.muted}>{upcoming.service} · {upcoming.date} · {upcoming.time}</Text>
            <Text style={s.link}>Посмотреть детали ›</Text>
          </TouchableOpacity>
        </>
      ) : null}

      <SectionTitle
        title="Популярные врачи"
        action={<Text onPress={() => r.push('/(tabs)/doctors')} style={s.link}>Все</Text>}
      />
      {doctors.slice(0, 3).map(d => <DoctorCard key={d.id} doctor={d} compact />)}

      <SectionTitle
        title="Услуги клиники"
        action={<Text onPress={() => r.push('/services')} style={s.link}>Все</Text>}
      />
      {services.slice(0, 3).map(x => (
        <TouchableOpacity
          key={x}
          style={s.service}
          onPress={() => r.push({ pathname: '/booking', params: { doctorId: 'olivia', prefillService: x } })}
        >
          <Text style={{ color: theme.ink, fontWeight: '600' }}>{x}</Text>
          <Text style={{ color: theme.blue, fontSize: 20 }}>›</Text>
        </TouchableOpacity>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  muted: { fontSize: 12, color: theme.muted },
  name: { fontSize: 24, fontWeight: '800', color: theme.ink, marginTop: 3 },
  headerIcons: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.line },
  dot: { position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 4, backgroundColor: theme.red },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center' },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 14, borderRadius: 13, borderColor: theme.line, borderWidth: 1, marginBottom: 18 },
  banner: { backgroundColor: theme.blue, borderRadius: 20, padding: 20 },
  bannerTag: { color: '#D8E4FF', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  bannerTitle: { fontSize: 25, fontWeight: '800', color: 'white', marginTop: 10 },
  bannerSub: { fontSize: 12, color: '#E0E8FF', lineHeight: 18, marginTop: 8 },
  upcoming: { backgroundColor: 'white', borderRadius: 15, padding: 16, borderWidth: 1, borderColor: '#EDF1FB' },
  doc: { fontWeight: '800', color: theme.ink, fontSize: 14 },
  link: { color: theme.blue, fontWeight: '700', marginTop: 8, fontSize: 12 },
  service: { backgroundColor: 'white', padding: 15, borderRadius: 13, marginBottom: 9, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
