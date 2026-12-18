import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAdmin } from '../../context/AdminContext';

export default function DashboardScreen() {
  const { news, users, logs } = useAdmin();
  const [stats, setStats] = useState({
    newsCount: news.length,
    publishedCount: 0,
    usersCount: users.length,
    activeUsersCount: 0,
    logsCount: logs.length,
    updatedAt: '',
  });

  useFocusEffect(
    useCallback(() => {
      const now = new Date();
      const time = now.toLocaleTimeString('uk-UA');
      setStats({
        newsCount: news.length,
        publishedCount: news.filter((n) => n.status === 'Опубліковано').length,
        usersCount: users.length,
        activeUsersCount: users.filter((u) => u.status === 'Активний').length,
        logsCount: logs.length,
        updatedAt: time,
      });
    }, [news, users, logs])
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Аналітика порталу</Text>
      <Text style={styles.subText}>Оновлено при фокусі: {stats.updatedAt}</Text>

      <View style={styles.card}>
        <View style={[styles.iconBox, { backgroundColor: '#e8f0fe' }]}>
          <Ionicons name="newspaper" size={26} color="#1e4fa3" />
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardLabel}>Загальна кількість новин</Text>
          <Text style={styles.cardValue}>{stats.newsCount}</Text>
          <Text style={styles.cardMeta}>Опубліковано: {stats.publishedCount}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={[styles.iconBox, { backgroundColor: '#dcfce7' }]}>
          <Ionicons name="people" size={26} color="#15803d" />
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardLabel}>Користувачі системи</Text>
          <Text style={styles.cardValue}>{stats.usersCount}</Text>
          <Text style={styles.cardMeta}>Активних: {stats.activeUsersCount}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={[styles.iconBox, { backgroundColor: '#fef3c7' }]}>
          <Ionicons name="document-text" size={26} color="#b45309" />
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardLabel}>Записів у системних логах</Text>
          <Text style={styles.cardValue}>{stats.logsCount}</Text>
          <Text style={styles.cardMeta}>Остання подія: {logs[0]?.action || '—'}</Text>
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
  content: {
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  subText: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardInfo: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600',
  },
  cardValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginVertical: 2,
  },
  cardMeta: {
    fontSize: 12,
    color: '#4b5563',
  },
});
