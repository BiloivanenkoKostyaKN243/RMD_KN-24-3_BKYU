import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';

function CustomDrawerContent(props) {
  const { userEmail, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const activeRouteName = props.state.routes[props.state.index]?.name;

  const menuItems = [
    { name: '(news)', label: 'Новини', icon: 'newspaper-outline' },
    { name: 'faq', label: 'Довідковий центр', icon: 'help-circle-outline' },
  ];

  return (
    <View style={[styles.drawerWrap, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView>
        <View style={styles.profileBox}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={28} color="#1e4fa3" />
          </View>
          <Text style={styles.userName}>Білоіваненко К.Ю.</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
        </View>

        <View style={styles.menuList}>
          {menuItems.map((item) => {
            const isActive = activeRouteName === item.name;
            return (
              <TouchableOpacity
                key={item.name}
                style={[styles.menuItem, isActive && styles.menuItemActive]}
                onPress={() => props.navigation.navigate(item.name)}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={isActive ? '#1e4fa3' : '#4b5563'}
                />
                <Text style={[styles.menuText, isActive && styles.menuTextActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={20} color="#dc2626" />
          <Text style={styles.logoutText}>Вийти</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: '#1e4fa3' },
        headerTintColor: '#ffffff',
        drawerActiveTintColor: '#1e4fa3',
      }}
    >
      <Drawer.Screen
        name="(news)"
        options={{
          drawerLabel: 'Новини',
          title: 'Стрічка новин',
        }}
      />
      <Drawer.Screen
        name="faq"
        options={{
          drawerLabel: 'Довідковий центр',
          title: 'Довідковий центр (FAQ)',
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerWrap: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  profileBox: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 8,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#e8f0fe',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  userEmail: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  menuList: {
    paddingHorizontal: 10,
    gap: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  menuItemActive: {
    backgroundColor: '#e8f0fe',
  },
  menuText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#374151',
  },
  menuTextActive: {
    color: '#1e4fa3',
    fontWeight: '700',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#fef2f2',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#dc2626',
  },
});
