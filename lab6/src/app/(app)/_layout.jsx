import React from 'react';
import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

export default function AppLayout() {
  const { user, loading } = useAuth();

  if (!loading && !user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1e4fa3' },
        headerTintColor: '#ffffff',
      }}
    >
      <Stack.Screen name="profile" options={{ title: 'Профіль користувача' }} />
    </Stack>
  );
}
