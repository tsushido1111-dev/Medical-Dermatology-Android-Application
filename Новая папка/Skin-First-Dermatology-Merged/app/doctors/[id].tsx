import { formatKZT } from '@/utils/currency';
import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { doctors } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function DoctorInfo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = useRouter();
  const { favorites, toggleFavorite, reviews } = useApp();
  const d = doctors.find(x => x.id === id) || doctors[0];
  const fav = favorites.includes(d.id);
  const doctorReviews = reviews.filter(rev => rev.doctorId === d.id);
  const totalReviews = d.reviews + doctorReviews.length;
  const avgRating = doctorReviews.length
    ? ((d.rating * d.reviews + doctorReviews.reduce((acc, rev) => acc + rev.rating, 0)) / totalReviews).toFixed(1)
    : d.rating.toFixed(1);

  return (
    <Screen>
      <TopBar
        title="Информация о враче"
        right={
          <TouchableOpacity onPress={() => toggleFavorite(d.id)}>
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={22} color={fav ? theme.red : theme.blue} />
          </TouchableOpacity>
        }
      />
      <View style={s.hero}>
        <View style={[s.avatar, { backgroundColor: d.color }]}>
          <Text style={s.initial}>{d.initials}</Text>
        </View>
        <Text style={s.name}>{d.name}</Text>
        <Text style={s.sub}>{d.specialty}</Text>
        <Text style={s.rating}>⭐ {avgRating} · {totalReviews} отзывов</Text>
        <Text style={s.sub}>{d.experience}</Text>
      </View>

      <Text style={s.heading}>О специалисте</Text>
      <Text style={s.body}>{d.about}</Text>

      <Text style={s.heading}>Образование и квалификация</Text>
      <Text style={s.body}>{d.education}</Text>

      <Text style={s.heading}>Подход к пациенту</Text>
      <Text style={s.body}>{d.approach}</Text>

      <Text style={s.heading}>Специализация</Text>
      <View style={s.tags}>
        {d.tags.map(t => <Text key={t} style={s.tag}>{t}</Text>)}
      </View>

      {doctorReviews.length > 0 && (
        <>
          <Text style={s.heading}>Отзывы пациентов ({doctorReviews.length})</Text>
          {doctorReviews.map(rev => (
            <View key={rev.id} style={s.reviewCard}>
              <View style={s.reviewHead}>
                <Text style={s.reviewAuthor}>{rev.userName}</Text>
                <Text style={s.reviewStars}>{'★'.repeat(rev.rating)}</Text>
              </View>
              <Text style={s.reviewText}>{rev.comment}</Text>
              <Text style={s.reviewDate}>{rev.date}</Text>
            </View>
          ))}
        </>
      )}

      <Text style={s.price}>Стоимость консультации: {formatKZT(d.price)}</Text>
      <Button title="Записаться на приём" onPress={() => r.push({ pathname: '/booking', params: { doctorId: d.id } })} />
      <Button title="Написать врачу в чат" variant="outline" onPress={() => r.push({ pathname: '/chat', params: { doctorName: d.name } })} />
      <Button title="Оставить отзыв" variant="secondary" onPress={() => r.push({ pathname: '/review', params: { doctorId: d.id } })} />
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: 'white', borderRadius: 18, padding: 22, alignItems: 'center' },
  avatar: { width: 112, height: 112, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  initial: { fontSize: 35, fontWeight: '800', color: '#53627D' },
  name: { fontSize: 17, fontWeight: '800', color: theme.ink, marginTop: 14, textAlign: 'center' },
  sub: { color: theme.muted, fontSize: 12, marginTop: 6 },
  rating: { color: theme.blue, fontWeight: '700', marginTop: 8 },
  heading: { fontSize: 16, fontWeight: '800', color: theme.ink, marginTop: 22, marginBottom: 8 },
  body: { fontSize: 13, color: '#65728A', lineHeight: 21 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: theme.pale, color: theme.blue, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, fontSize: 11 },
  reviewCard: { backgroundColor: 'white', borderRadius: 14, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#EDF1FB' },
  reviewHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewAuthor: { fontSize: 13, fontWeight: '700', color: theme.ink },
  reviewStars: { fontSize: 12, color: theme.orange },
  reviewText: { fontSize: 12, color: '#53627D', marginTop: 6, lineHeight: 18 },
  reviewDate: { fontSize: 10, color: theme.muted, marginTop: 6 },
  price: { fontSize: 15, fontWeight: '800', color: theme.ink, marginTop: 22 },
});
