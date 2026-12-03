import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, Alert, TextInput, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';

const onlyDigits = (v: string) => v.replace(/\D/g, '');

export default function PaymentMethod() {
  const { paymentMethod, setPaymentMethod } = useApp();
  const [method, setMethod] = useState(paymentMethod || 'Банковская карта');
  const [number, setNumber] = useState('');
  const [holder, setHolder] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const changeNumber = (v: string) => setNumber(onlyDigits(v).slice(0, 19).replace(/(.{4})/g, '$1 ').trim());
  const changeExpiry = (v: string) => {
    const x = onlyDigits(v).slice(0, 4);
    setExpiry(x.length > 2 ? x.slice(0, 2) + '/' + x.slice(2) : x);
  };

  return (
    <Screen>
      <TopBar title="Способ оплаты" />
      {['Банковская карта', 'Apple Pay', 'PayPal', 'Google Pay'].map(x => (
        <TouchableOpacity key={x} onPress={() => setMethod(x)} style={s.row}>
          <Text style={s.label}>{x}</Text>
          <Text style={{ color: theme.blue }}>{method === x ? '●' : '○'}</Text>
        </TouchableOpacity>
      ))}
      {method === 'Банковская карта' && (
        <>
          <Text style={s.label}>Номер карты</Text>
          <TextInput style={s.input} value={number} onChangeText={changeNumber} keyboardType="number-pad" placeholder="0000 0000 0000 0000" />
          <Text style={s.label}>Имя держателя</Text>
          <TextInput style={s.input} value={holder} onChangeText={setHolder} placeholder="IVAN IVANOV" autoCapitalize="characters" />
          <View style={s.fields}>
            <View style={{ flex: 1 }}>
              <Text style={s.label}>Срок действия</Text>
              <TextInput style={s.input} value={expiry} onChangeText={changeExpiry} placeholder="ММ/ГГ" keyboardType="number-pad" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.label}>CVV / CVC</Text>
              <TextInput style={s.input} value={cvv} onChangeText={v => setCvv(onlyDigits(v).slice(0, 4))} placeholder="•••" keyboardType="number-pad" secureTextEntry />
            </View>
          </View>
        </>
      )}
      <Button
        title="Сохранить способ оплаты"
        onPress={async () => {
          if (method === 'Банковская карта' && (onlyDigits(number).length < 13 || !holder.trim() || !/^((0[1-9])|(1[0-2]))\/\d{2}$/.test(expiry) || !/^\d{3,4}$/.test(cvv))) {
            Alert.alert('Проверьте данные', 'Заполните номер карты, имя, срок действия и CVV.');
            return;
          }
          await setPaymentMethod(method);
          Alert.alert('Сохранено', `Основной способ оплаты: ${method}. Полный номер карты и CVV не сохраняются.`);
          setCvv('');
        }}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 9, flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 13, color: theme.ink, fontWeight: '600', marginTop: 14, marginBottom: 7 },
  input: { backgroundColor: 'white', borderWidth: 1, borderColor: theme.line, borderRadius: 12, padding: 14, color: theme.ink },
  fields: { flexDirection: 'row', gap: 12 },
});
