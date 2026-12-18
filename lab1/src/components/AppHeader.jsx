import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AppHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.logoCircle}>
        <Ionicons name="school" size={22} color="#1e4fa3" />
      </View>

      <View style={styles.titleBlock}>
        <Text style={styles.title}>Лабораторна робота 1</Text>
        <Text style={styles.subtitle}>Білоіваненко К.Ю., КН-24-3</Text>
      </View>

      <TouchableOpacity
        style={styles.settingsBtn}
        onPress={() => Alert.alert('Налаштування', 'Лабораторна робота №1\nЖитомирська політехніка')}
      >
        <Ionicons name="settings-sharp" size={20} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  logoCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#e8f0fe',
    borderWidth: 2,
    borderColor: '#1e4fa3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 2,
  },
  settingsBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#c4c9d1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
