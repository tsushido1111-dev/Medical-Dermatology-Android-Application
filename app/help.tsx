import React, { useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { theme } from '@/constants/theme';

const FAQ_ITEMS = [
  ['Как записаться на приём к дерматологу?', 'Выберите специалиста в разделе «Врачи» или услугу в списке клиники, укажите удобную дату и время и подтвердите запись.'],
  ['Можно ли отменить или перенести запись?', 'Да, откройте раздел «Записи», выберите предстоящий визит и нажмите «Отменить запись» с указанием причины.'],
  ['Как добавить врача или услугу в избранное?', 'Нажмите на значок сердца в карточке врача или на экране услуг. Все сохранённые позиции доступны во вкладке «Избранное».'],
  ['Безопасна ли оплата в приложении?', 'В текущей версии используется демонстрационный режим проверки карты: полный номер карты и CVV никуда не отправляются и не сохраняются.'],
];

export default function Help() {
  const r = useRouter();
  const [tab, setTab] = useState<'faq' | 'contact'>('faq');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <Screen>
      <TopBar title="Центр помощи" />
      <View style={s.tabs}>
        <TouchableOpacity onPress={() => setTab('faq')} style={[s.tab, tab === 'faq' && s.activeTab]}>
          <Text style={[s.tabText, tab === 'faq' && s.activeTabText]}>FAQ</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('contact')} style={[s.tab, tab === 'contact' && s.activeTab]}>
          <Text style={[s.tabText, tab === 'contact' && s.activeTabText]}>Связаться с нами</Text>
        </TouchableOpacity>
      </View>

      {tab === 'faq' ? (
        FAQ_ITEMS.map(([q, a], idx) => {
          const opened = openIdx === idx;
          return (
            <TouchableOpacity key={q} style={s.faqCard} onPress={() => setOpenIdx(opened ? null : idx)} activeOpacity={0.85}>
              <View style={s.faqHead}>
                <Text style={s.faqQ}>{q}</Text>
                <Ionicons name={opened ? 'chevron-up' : 'chevron-down'} size={18} color={theme.blue} />
              </View>
              {opened && <Text style={s.faqA}>{a}</Text>}
            </TouchableOpacity>
          );
        })
      ) : (
        <View>
          <View style={s.contactCard}>
            <Ionicons name="chatbubbles-outline" size={22} color={theme.blue} />
            <View style={{ flex: 1 }}>
              <Text style={s.contactTitle}>Онлайн-чат клиники</Text>
              <Text style={s.contactSub}>Отвечаем ежедневно с 09:00 до 21:00</Text>
            </View>
          </View>
          <View style={s.contactCard}>
            <Ionicons name="call-outline" size={22} color={theme.blue} />
            <View style={{ flex: 1 }}>
              <Text style={s.contactTitle}>Телефон регистратуры</Text>
              <Text style={s.contactSub}>+7 (727) 355-01-99</Text>
            </View>
          </View>
          <View style={s.contactCard}>
            <Ionicons name="location-outline" size={22} color={theme.blue} />
            <View style={{ flex: 1 }}>
              <Text style={s.contactTitle}>Адрес клиники</Text>
              <Text style={s.contactSub}>г. Алматы, пр. Аль-Фараби, 77/7</Text>
            </View>
          </View>
          <Button title="Открыть чат поддержки" onPress={() => r.push('/chat')} />
        </View>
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
  faqCard: { backgroundColor: 'white', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#EDF1FB' },
  faqHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  faqQ: { fontSize: 13, fontWeight: '700', color: theme.ink, flex: 1 },
  faqA: { fontSize: 12, color: theme.muted, marginTop: 10, lineHeight: 19 },
  contactCard: { backgroundColor: 'white', borderRadius: 14, padding: 16, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 14 },
  contactTitle: { fontSize: 14, fontWeight: '700', color: theme.ink },
  contactSub: { fontSize: 12, color: theme.muted, marginTop: 3 },
});
