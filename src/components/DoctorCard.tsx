import { formatKZT } from '@/utils/currency';
import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Doctor } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export function DoctorCard({ doctor, compact = false }: { doctor: Doctor; compact?: boolean }) {
  const router = useRouter();
  const { favorites, toggleFavorite, reviews } = useApp();
  const isFav = favorites.includes(doctor.id);
  const docReviews = reviews.filter(r => r.doctorId === doctor.id);
  const totalReviews = doctor.reviews + docReviews.length;
  const avgRating = docReviews.length
    ? ((doctor.rating * doctor.reviews + docReviews.reduce((acc, r) => acc + r.rating, 0)) / totalReviews).toFixed(1)
    : doctor.rating.toFixed(1);

  return (
    <View style={s.card}>
      <TouchableOpacity
        onPress={() => router.push(`/doctors/${doctor.id}`)}
        style={s.mainPress}
        activeOpacity={0.85}
      >
        <View style={[s.avatar, { backgroundColor: doctor.color }]}>
          <Text style={s.initials}>{doctor.initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.name} numberOfLines={1}>{doctor.name}</Text>
          <Text style={s.muted}>{doctor.specialty}</Text>
          <Text style={s.muted}>⭐ {avgRating} ({totalReviews}) · {doctor.experience}</Text>
          {!compact && <Text style={s.price}>{formatKZT(doctor.price)} / приём</Text>}
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => toggleFavorite(doctor.id)}
        hitSlop={8}
        style={s.favBtn}
      >
        <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={18} color={isFav ? theme.red : theme.blue} />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 17, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12, borderWidth: 1, borderColor: '#EDF1FB' },
  mainPress: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 74, height: 78, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 23, fontWeight: '800', color: '#53627D' },
  name: { fontSize: 13, fontWeight: '800', color: theme.ink, marginBottom: 2 },
  favBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: theme.pale2, alignItems: 'center', justifyContent: 'center' },
  muted: { fontSize: 11, color: theme.muted, marginTop: 3 },
  price: { color: theme.blue, fontWeight: '800', marginTop: 5, fontSize: 12 },
});
