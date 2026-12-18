import React from 'react';
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1e4fa3' },
        headerTintColor: '#ffffff',
      }}
    >
      <Stack.Screen name="login" options={{ title: 'Вхід у магазин' }} />
      <Stack.Screen name="register" options={{ title: 'Реєстрація' }} />
    </Stack>
  );
}
