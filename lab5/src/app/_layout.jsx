import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1e4fa3' },
          headerTintColor: '#ffffff',
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Файловий менеджер' }} />
        <Stack.Screen name="file-view" options={{ title: 'Редактор файлу' }} />
        <Stack.Screen
          name="create-modal"
          options={{ presentation: 'modal', title: 'Створити' }}
        />
        <Stack.Screen
          name="file-info"
          options={{ presentation: 'modal', title: 'Інформація про файл' }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
