import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { services } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Services() {
  const r = useRouter();
  const { favoriteServices, toggleFavoriteService } = useApp();

  return (
    <Screen>
      <TopBar title="Услуги клиники" />
      {services.map((x) => {
        const isFav = favoriteServices.includes(x);
        return (
          <View key={x} style={s.card}>
            <TouchableOpacity
              style={s.mainPress}
              activeOpacity={0.85}
              onPress={() => r.push({ pathname: '/booking', params: { doctorId: 'olivia', prefillService: x } })}
            >
              <View style={{ flex: 1 }}>
                <Text style={s.name}>{x}</Text>
                <Text style={s.sub}>Консультация и индивидуальный план лечения</Text>
                <Text style={s.link}>Записаться ›</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleFavoriteService(x)}
              hitSlop={8}
              style={s.favBtn}
            >
              <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={18} color={isFav ? theme.red : theme.blue} />
            </TouchableOpacity>
          </View>
        );
      })}
    </Screen>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 15, marginBottom: 10, borderWidth: 1, borderColor: '#EDF1FB', flexDirection: 'row', alignItems: 'center', gap: 12 },
  mainPress: { flex: 1 },
  name: { fontSize: 14, fontWeight: '800', color: theme.ink },
  sub: { fontSize: 11, color: theme.muted, marginTop: 6 },
  link: { color: theme.blue, fontWeight: '700', marginTop: 10, fontSize: 12 },
  favBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: theme.pale2, alignItems: 'center', justifyContent: 'center' },
});
