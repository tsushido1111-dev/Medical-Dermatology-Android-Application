import React, { useMemo, useState } from 'react';
import { Text, TextInput, View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { DoctorCard } from '@/components/DoctorCard';
import { EmptyState } from '@/components/EmptyState';
import { doctors } from '@/data/doctors';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Doctors() {
  const { favorites } = useApp();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<'Все' | 'Рейтинг 4.8+' | 'Женщина' | 'Мужчина' | 'Избранные'>('Все');

  const list = useMemo(() => {
    return doctors
      .filter(d => {
        const queryMatch = (d.name + ' ' + d.specialty + ' ' + d.tags.join(' ')).toLowerCase().includes(q.toLowerCase());
        if (!queryMatch) return false;
        if (filter === 'Рейтинг 4.8+') return d.rating >= 4.8;
        if (filter === 'Женщина') return d.gender === 'Женщина';
        if (filter === 'Мужчина') return d.gender === 'Мужчина';
        if (filter === 'Избранные') return favorites.includes(d.id);
        return true;
      })
      .sort((a, b) => (filter === 'Рейтинг 4.8+' ? b.rating - a.rating : 0));
  }, [q, filter, favorites]);

  return (
    <Screen>
      <TopBar title="Врачи" back={false} />
      <TextInput
        style={s.search}
        value={q}
        onChangeText={setQ}
        placeholder="Поиск врача, диагноза или услуги"
        placeholderTextColor={theme.muted}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filters}>
        {(['Все', 'Рейтинг 4.8+', 'Женщина', 'Мужчина', 'Избранные'] as const).map(x => (
          <TouchableOpacity key={x} onPress={() => setFilter(x)} style={[s.chip, filter === x && s.active]}>
            <Text style={{ color: filter === x ? 'white' : theme.blue, fontWeight: '700', fontSize: 12 }}>{x}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={s.count}>Найдено специалистов: {list.length}</Text>
      {list.length ? (
        list.map(d => <DoctorCard key={d.id} doctor={d} />)
      ) : (
        <EmptyState title="Специалисты не найдены" subtitle="Попробуйте изменить поисковый запрос или фильтр" />
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  search: { backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: theme.line, color: theme.ink },
  filters: { flexDirection: 'row', gap: 8, paddingVertical: 14 },
  chip: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 22, backgroundColor: theme.pale },
  active: { backgroundColor: theme.blue },
  count: { fontSize: 12, color: theme.muted, marginBottom: 10 },
});
