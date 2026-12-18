import React, { useMemo, useCallback } from 'react';
import {
  View,
  Text,
  VirtualizedList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAdmin } from '../../../context/AdminContext';

const ITEM_HEIGHT = 104;

export default function AdminNewsListScreen() {
  const router = useRouter();
  const { news, newsFilter } = useAdmin();

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      if (newsFilter.category !== 'Усі' && item.category !== newsFilter.category) {
        return false;
      }
      if (newsFilter.status !== 'Усі' && item.status !== newsFilter.status) {
        return false;
      }
      return true;
    });
  }, [news, newsFilter]);

  const getItem = useCallback((data, index) => data[index], []);
  const getItemCount = useCallback((data) => data.length, []);
  const getItemLayout = useCallback(
    (_, index) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  const getStatusStyle = (status) => {
    if (status === 'Опубліковано') return styles.statusPublished;
    if (status === 'Чернетка') return styles.statusDraft;
    return styles.statusReview;
  };

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => router.push('/filter-modal?type=news')}
        >
          <Ionicons name="filter" size={18} color="#1e4fa3" />
          <Text style={styles.filterBtnText}>
            Фільтр ({filteredNews.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push('/news-modal')}
        >
          <Ionicons name="add" size={20} color="#ffffff" />
          <Text style={styles.addBtnText}>Додати</Text>
        </TouchableOpacity>
      </View>

      <VirtualizedList
        data={filteredNews}
        initialNumToRender={10}
        getItem={getItem}
        getItemCount={getItemCount}
        getItemLayout={getItemLayout}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/(admin)/news/${item.id}`)}
          >
            <View style={styles.rowTop}>
              <Text style={styles.category}>{item.category}</Text>
              <View style={[styles.badge, getStatusStyle(item.status)]}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.date}>{item.createdAt}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#e8f0fe',
  },
  filterBtnText: {
    color: '#1e4fa3',
    fontWeight: '600',
    fontSize: 14,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#1e4fa3',
  },
  addBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    height: 92,
    marginHorizontal: 14,
    marginVertical: 6,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e4fa3',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusPublished: {
    backgroundColor: '#dcfce7',
  },
  statusDraft: {
    backgroundColor: '#e5e7eb',
  },
  statusReview: {
    backgroundColor: '#fef3c7',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#111827',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  date: {
    fontSize: 11,
    color: '#9ca3af',
  },
});
