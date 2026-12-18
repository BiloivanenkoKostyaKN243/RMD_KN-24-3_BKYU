import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AdminProvider } from '../context/AdminContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AdminProvider>
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen name="(admin)" options={{ headerShown: false }} />
            <Stack.Screen
              name="news-modal"
              options={{
                presentation: 'modal',
                title: 'Редактор новини',
                headerStyle: { backgroundColor: '#1e4fa3' },
                headerTintColor: '#ffffff',
              }}
            />
            <Stack.Screen
              name="filter-modal"
              options={{
                presentation: 'formSheet',
                sheetAllowedDetents: [0.5, 0.8],
                sheetGrabberVisible: true,
                title: 'Фільтрація',
              }}
            />
          </Stack>
        </AdminProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
