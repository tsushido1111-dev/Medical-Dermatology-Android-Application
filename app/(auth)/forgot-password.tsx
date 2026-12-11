import React, { useState } from 'react';
import { Alert, Text } from 'react-native';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { InputField } from '@/components/InputField';
import { Button } from '@/components/Button';
import { theme } from '@/constants/theme';

export default function Forgot() {
  const [email, setEmail] = useState('');

  return (
    <Screen>
      <TopBar title="Восстановление" />
      <Text style={{ color: theme.muted, lineHeight: 21 }}>
        Введите адрес электронной почты, связанный с аккаунтом. В демонстрационной версии отправка письма не подключена.
      </Text>
      <InputField
        label="Электронная почта"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <Button
        title="Продолжить"
        onPress={() =>
          Alert.alert(
            'Восстановление пароля',
            'Для реальной отправки письма необходимо подключить сервер авторизации.'
          )
        }
      />
    </Screen>
  );
}
