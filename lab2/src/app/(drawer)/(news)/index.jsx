import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ALL_NEWS } from '../../../data/newsData';
import NewsCard, { NEWS_ITEM_HEIGHT } from '../../../components/NewsCard';

const PAGE_SIZE = 20;

export default function NewsFeedScreen() {
  const router = useRouter();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const visibleNews = ALL_NEWS.slice(0, visibleCount);

  const handleOpenDetails = useCallback(
    (id) => {
      router.push(`/(drawer)/(news)/${id}`);
    },
    [router]
  );

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setVisibleCount(PAGE_SIZE);
      setRefreshing(false);
    }, 600);
  }, []);

  const handleEndReached = useCallback(() => {
    if (loadingMore || visibleCount >= ALL_NEWS.length) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, ALL_NEWS.length));
      setLoadingMore(false);
    }, 400);
  }, [loadingMore, visibleCount]);

  const getItemLayout = useCallback(
    (_, index) => ({
      length: NEWS_ITEM_HEIGHT,
      offset: NEWS_ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  const renderItem = useCallback(
    ({ item }) => <NewsCard item={item} onPress={handleOpenDetails} />,
    [handleOpenDetails]
  );

  return (
    <View style={styles.container}>
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>
          Показано {visibleNews.length} з {ALL_NEWS.length} новин
        </Text>
      </View>

      <FlatList
        data={visibleNews}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.4}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={7}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footer}>
              <ActivityIndicator size="small" color="#1e4fa3" />
              <Text style={styles.footerText}>Завантаження новин...</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  infoBar: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  infoText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  footer: {
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    fontSize: 13,
    color: '#6b7280',
  },
});
