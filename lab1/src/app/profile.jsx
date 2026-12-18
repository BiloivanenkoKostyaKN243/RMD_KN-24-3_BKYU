import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const INITIAL_PROFILE = {
  fullName: 'Білоіваненко Костянтин Юрійович',
  email: 'kn243_bkyu@student.ztu.edu.ua',
  group: 'КН-24-3',
};

export default function ProfileScreen() {
  const [fullName, setFullName] = useState(INITIAL_PROFILE.fullName);
  const [email, setEmail] = useState(INITIAL_PROFILE.email);
  const [group, setGroup] = useState(INITIAL_PROFILE.group);
  const [notifications, setNotifications] = useState(true);

  const handleReset = () => {
    setFullName(INITIAL_PROFILE.fullName);
    setEmail(INITIAL_PROFILE.email);
    setGroup(INITIAL_PROFILE.group);
    Alert.alert('Скасовано', 'Зміни профілю скасовано');
  };

  const handleSave = () => {
    Alert.alert('Збережено', 'Дані профілю оновлено');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <View style={styles.bannerActions}>
          <TouchableOpacity style={styles.actionCircle} onPress={handleReset}>
            <Ionicons name="close" size={18} color="#ffffff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCircle} onPress={handleSave}>
            <Ionicons name="checkmark" size={18} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.avatarWrapper}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={58} color="#4b5563" />
        </View>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.fieldLabel}>ПІБ</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />

        <View style={styles.card}>
          <Text style={styles.cardHeader}>КОНТАКТИ</Text>

          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={[styles.fieldLabel, { marginTop: 10 }]}>Група</Text>
          <TextInput
            style={styles.input}
            value={group}
            onChangeText={setGroup}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardHeader}>НАЛАШТУВАННЯ</Text>

          <View style={styles.switchRow}>
            <View style={styles.switchLabelWrap}>
              <Ionicons name="notifications-outline" size={20} color="#1e4fa3" />
              <Text style={styles.switchText}>Сповіщення</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={notifications ? '#1e4fa3' : '#f3f4f6'}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  banner: {
    height: 115,
    backgroundColor: '#1e4fa3',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  bannerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  actionCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrapper: {
    alignItems: 'center',
    marginTop: -56,
  },
  avatarCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#f3f4f6',
    borderWidth: 4,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  formSection: {
    paddingHorizontal: 14,
    marginTop: 14,
  },
  fieldLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#111827',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardHeader: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6b7280',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
});
