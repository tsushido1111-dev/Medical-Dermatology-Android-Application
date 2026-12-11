import React from 'react';
import { Stack, Redirect } from 'expo-router';
import { useApp } from '@/context/AppContext';

export default function AuthLayout() {
  const { user, loading } = useApp();

  if (!loading && user) {
    return <Redirect href="/(tabs)" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
