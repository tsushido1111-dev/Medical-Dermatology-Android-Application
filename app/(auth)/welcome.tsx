import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { theme } from '@/constants/theme';

export default function Welcome() {
  const r = useRouter();

  return (
    <View style={s.root}>
      <View style={s.brand}>
        <Text style={s.flower}>✿</Text>
        <Text style={s.logo}>Skin First</Text>
        <Text style={s.tag}>Dermatology Center</Text>
      </View>
      <View style={s.bottom}>
        <Text style={s.title}>Здоровая кожа начинается здесь</Text>
        <Text style={s.sub}>Персональная забота о вашей коже и здоровье</Text>
        <Button title="Войти" onPress={() => r.push('/(auth)/login')} />
        <Button
          title="Создать аккаунт"
          variant="secondary"
          onPress={() => r.push('/(auth)/signup')}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'white',
  },
  brand: {
    height: '56%',
    backgroundColor: theme.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flower: {
    fontSize: 70,
    color: 'white',
  },
  logo: {
    fontSize: 38,
    color: 'white',
    fontWeight: '300',
    letterSpacing: 1,
  },
  tag: {
    fontSize: 11,
    color: 'white',
    marginTop: 6,
  },
  bottom: {
    flex: 1,
    justifyContent: 'center',
    padding: 26,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.ink,
    textAlign: 'center',
  },
  sub: {
    fontSize: 13,
    color: theme.muted,
    textAlign: 'center',
    marginVertical: 12,
    lineHeight: 20,
  },
});
