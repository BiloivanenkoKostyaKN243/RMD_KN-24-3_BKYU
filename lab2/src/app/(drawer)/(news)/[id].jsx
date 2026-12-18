import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ALL_NEWS } from '../../../data/newsData';

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const newsItem = ALL_NEWS.find((item) => item.id === String(id));

  if (!newsItem) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Новину не знайдено</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Повернутися</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color="#1e4fa3" />
        <Text style={styles.backText}>Назад до стрічки</Text>
      </TouchableOpacity>

      <Image source={{ uri: newsItem.image }} style={styles.image} />

      <View style={styles.metaRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{newsItem.category}</Text>
        </View>
        <Text style={styles.date}>{newsItem.date}</Text>
      </View>

      <Text style={styles.title}>{newsItem.title}</Text>
      <Text style={styles.idText}>ID маршруту: {id}</Text>
      <Text style={styles.body}>{newsItem.content}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  notFound: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 14,
  },
  backBtn: {
    backgroundColor: '#1e4fa3',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backBtnText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e4fa3',
  },
  image: {
    width: '100%',
    height: 210,
    borderRadius: 12,
    backgroundColor: '#d1d5db',
    marginBottom: 14,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: '#e8f0fe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#1e4fa3',
    fontSize: 12,
    fontWeight: '700',
  },
  date: {
    fontSize: 13,
    color: '#6b7280',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 26,
  },
  idText: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 6,
    marginBottom: 14,
  },
  body: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 23,
  },
});
