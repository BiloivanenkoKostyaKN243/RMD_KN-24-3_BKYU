import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAdmin } from '../../../context/AdminContext';

export default function AdminNewsDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { news, deleteNews } = useAdmin();

  const item = news.find((n) => n.id === String(id));

  if (!item) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Новину не знайдено</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Видалення новини',
      `Ви впевнені, що хочете видалити «${item.title}»?`,
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Видалити',
          style: 'destructive',
          onPress: () => {
            deleteNews(item.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color="#1e4fa3" />
        <Text style={styles.backText}>До списку новин</Text>
      </TouchableOpacity>

      <Image source={{ uri: item.imageUrl }} style={styles.image} />

      <View style={styles.metaRow}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>Дата створення: {item.createdAt}</Text>
      <Text style={styles.body}>{item.text}</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => router.push(`/news-modal?id=${item.id}`)}
        >
          <Ionicons name="create-outline" size={18} color="#ffffff" />
          <Text style={styles.actionText}>Редагувати</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={18} color="#ffffff" />
          <Text style={styles.actionText}>Видалити</Text>
        </TouchableOpacity>
      </View>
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
  },
  notFound: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 12,
  },
  backBtn: {
    backgroundColor: '#1e4fa3',
    paddingHorizontal: 16,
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
    marginBottom: 12,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e4fa3',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    backgroundColor: '#d1d5db',
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  category: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e4fa3',
  },
  status: {
    fontSize: 13,
    fontWeight: '600',
    color: '#15803d',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 6,
    marginBottom: 14,
  },
  body: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1e4fa3',
    paddingVertical: 12,
    borderRadius: 10,
  },
  deleteBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#dc2626',
    paddingVertical: 12,
    borderRadius: 10,
  },
  actionText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
});
