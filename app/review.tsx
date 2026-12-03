import React, { useState } from 'react';
import { Text, TextInput, Alert, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { doctors } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Review() {
  const { doctorId, appointmentId } = useLocalSearchParams<{ doctorId?: string; appointmentId?: string }>();
  const r = useRouter();
  const { user, addReview } = useApp();
  const doctor = doctors.find(d => d.id === doctorId) || doctors[0];

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  const submit = async () => {
    if (!review.trim()) {
      Alert.alert('Добавьте отзыв', 'Напишите несколько слов о консультации.');
      return;
    }
    await addReview(
      {
        id: `rev-${Date.now()}`,
        doctorId: doctor.id,
        userName: user?.fullName || 'Пациент',
        rating,
        comment: review.trim(),
        date: 'Сегодня',
      },
      appointmentId
    );
    Alert.alert('Спасибо!', 'Ваш отзыв успешно опубликован в профиле врача.');
    r.back();
  };

  return (
    <Screen>
      <TopBar title="Оставить отзыв" />
      <View style={s.docBox}>
        <View style={[s.avatar, { backgroundColor: doctor.color }]}>
          <Text style={s.initials}>{doctor.initials}</Text>
        </View>
        <Text style={s.docName}>{doctor.name}</Text>
        <Text style={s.docSpec}>{doctor.specialty}</Text>
      </View>
      <Text style={s.label}>Оцените консультацию</Text>
      <Text style={s.stars}>
        {[1, 2, 3, 4, 5].map(n => (
          <Text key={n} onPress={() => setRating(n)}>{n <= rating ? '★' : '☆'} </Text>
        ))}
      </Text>
      <TextInput
        multiline
        value={review}
        onChangeText={setReview}
        placeholder="Расскажите о своём впечатлении от приёма..."
        placeholderTextColor={theme.muted}
        style={s.input}
      />
      <Button title="Отправить отзыв" onPress={submit} />
    </Screen>
  );
}

const s = StyleSheet.create({
  docBox: { backgroundColor: 'white', borderRadius: 16, padding: 16, alignItems: 'center', marginBottom: 18 },
  avatar: { width: 68, height: 68, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 22, fontWeight: '800', color: '#53627D' },
  docName: { fontSize: 15, fontWeight: '800', color: theme.ink, marginTop: 10 },
  docSpec: { fontSize: 12, color: theme.muted, marginTop: 3 },
  label: { fontSize: 14, fontWeight: '700', color: theme.ink, textAlign: 'center' },
  stars: { fontSize: 32, color: theme.orange, marginTop: 10, textAlign: 'center' },
  input: { height: 140, textAlignVertical: 'top', backgroundColor: 'white', borderRadius: 14, padding: 15, marginTop: 18, color: theme.ink, borderWidth: 1, borderColor: theme.line },
});
