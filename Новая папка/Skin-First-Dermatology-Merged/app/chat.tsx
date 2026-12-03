import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

export default function Chat() {
  const { doctorName } = useLocalSearchParams<{ doctorName?: string }>();
  const { chatMessages, sendChatMessage } = useApp();
  const [message, setMessage] = useState('');

  const handleSend = async () => {
    if (!message.trim()) return;
    const text = message;
    setMessage('');
    await sendChatMessage(text);
  };

  return (
    <Screen scroll={false} style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 20 }}>
        <TopBar title={doctorName || 'Чат с клиникой'} />
      </View>
      <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} contentContainerStyle={{ paddingBottom: 16 }}>
        {chatMessages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <View key={m.id} style={[s.bubble, isUser ? s.userBubble : s.clinicBubble]}>
              <Text style={{ color: isUser ? 'white' : theme.ink, fontSize: 13, lineHeight: 19 }}>{m.text}</Text>
              <Text style={[s.time, { color: isUser ? '#DCE6FF' : theme.muted }]}>{m.time}</Text>
            </View>
          );
        })}
      </ScrollView>
      <View style={s.row}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Введите сообщение..."
          placeholderTextColor={theme.muted}
          style={s.input}
        />
        <TouchableOpacity onPress={handleSend} style={s.send}>
          <Text style={{ color: 'white', fontWeight: '800' }}>➤</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  bubble: { padding: 14, borderRadius: 16, marginBottom: 10, maxWidth: '82%' },
  clinicBubble: { backgroundColor: 'white', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: theme.blue, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  time: { fontSize: 10, marginTop: 6, alignSelf: 'flex-end' },
  row: { flexDirection: 'row', padding: 14, gap: 8, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: theme.line },
  input: { flex: 1, backgroundColor: '#EEF2FF', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, color: theme.ink },
  send: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.blue, alignItems: 'center', justifyContent: 'center' },
});
