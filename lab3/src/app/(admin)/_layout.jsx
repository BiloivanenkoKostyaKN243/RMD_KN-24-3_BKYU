import React from 'react';
import { Redirect } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { useAdmin } from '../../context/AdminContext';
import AdminDrawerContent from '../../components/AdminDrawerContent';

export default function AdminLayout() {
  const { isAuthenticated } = useAdmin();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Drawer
      drawerContent={(props) => <AdminDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: '#1e4fa3' },
        headerTintColor: '#ffffff',
      }}
    >
      <Drawer.Screen name="index" options={{ title: 'Дашборд' }} />
      <Drawer.Screen name="news" options={{ title: 'Управління новинами' }} />
      <Drawer.Screen name="users" options={{ title: 'Користувачі' }} />
      <Drawer.Screen name="logs" options={{ title: 'Системні логи' }} />
    </Drawer>
  );
}
