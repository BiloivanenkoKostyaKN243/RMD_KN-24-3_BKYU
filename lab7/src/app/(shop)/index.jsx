import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  Switch,
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';

const PAGE_SIZE = 10;

const CATEGORIES = [
  { key: 'clothes', label: 'Одяг' },
  { key: 'accessories', label: 'Аксесуари' },
  { key: 'souvenirs', label: 'Сувеніри' },
  { key: 'uniform', label: 'Форма' },
  { key: 'kids', label: 'Дитяче' },
];

const SORT_OPTIONS = [
  { key: 'newest', label: 'Новіші' },
  { key: 'price_asc', label: 'Дешевші' },
  { key: 'price_desc', label: 'Дорожчі' },
];

export default function CatalogScreen() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  const fetchProducts = useCallback(
    async (pageIndex, reset = false) => {
      if (loading) return;
      setLoading(true);
      try {
        const from = pageIndex * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;

        let query = supabase.from('products').select('*');

        if (search.trim()) {
          query = query.ilike('title', `%${search.trim()}%`);
        }
        if (selectedCategories.length > 0) {
          query = query.in('category', selectedCategories);
        }
        if (minPrice.trim() && !isNaN(Number(minPrice))) {
          query = query.gte('price', Number(minPrice));
        }
        if (maxPrice.trim() && !isNaN(Number(maxPrice))) {
          query = query.lte('price', Number(maxPrice));
        }
        if (onlyInStock) {
          query = query.eq('in_stock', true);
        }

        if (sortBy === 'price_asc') {
          query = query.order('price', { ascending: true });
        } else if (sortBy === 'price_desc') {
          query = query.order('price', { ascending: false });
        } else {
          query = query.order('created_at', { ascending: false });
        }

        query = query.range(from, to);

        const { data, error } = await query;
        if (error) {
          Alert.alert('Помилка', error.message);
          return;
        }

        const list = data || [];
        setHasMore(list.length === PAGE_SIZE);
        setProducts((prev) => (reset ? list : [...prev, ...list]));
        setPage(pageIndex);
      } finally {
        setLoading(false);
      }
    },
    [search, selectedCategories, minPrice, maxPrice, onlyInStock, sortBy]
  );

  useEffect(() => {
    fetchProducts(0, true);
  }, [fetchProducts]);

  const toggleCategory = (key) => {
    setSelectedCategories((prev) =>
      prev.includes(key) ? prev.filter((c) => c !== key) : [...prev, key]
    );
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      fetchProducts(page + 1, false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#9ca3af" />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Пошук товарів..."
          />
        </View>
        <TouchableOpacity
          style={[styles.filterBtn, showFilters && styles.filterBtnActive]}
          onPress={() => setShowFilters((prev) => !prev)}
        >
          <Ionicons
            name="options-outline"
            size={20}
            color={showFilters ? '#ffffff' : '#1e4fa3'}
          />
        </TouchableOpacity>
      </View>

      {showFilters && (
        <View style={styles.filterPanel}>
          <Text style={styles.filterTitle}>Категорії</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chipRow}>
              {CATEGORIES.map((cat) => {
                const active = selectedCategories.includes(cat.key);
                return (
                  <TouchableOpacity
                    key={cat.key}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => toggleCategory(cat.key)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <View style={styles.priceRow}>
            <TextInput
              style={styles.priceInput}
              value={minPrice}
              onChangeText={setMinPrice}
              keyboardType="numeric"
              placeholder="Ціна від"
            />
            <TextInput
              style={styles.priceInput}
              value={maxPrice}
              onChangeText={setMaxPrice}
              keyboardType="numeric"
              placeholder="Ціна до"
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Лише в наявності</Text>
            <Switch value={onlyInStock} onValueChange={setOnlyInStock} />
          </View>

          <View style={styles.chipRow}>
            {SORT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                style={[styles.chip, sortBy === opt.key && styles.chipActive]}
                onPress={() => setSortBy(opt.key)}
              >
                <Text
                  style={[
                    styles.chipText,
                    sortBy === opt.key && styles.chipTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={
          !loading ? (
            <Text style={styles.emptyText}>Товарів не знайдено</Text>
          ) : null
        }
        ListFooterComponent={
          loading ? (
            <ActivityIndicator style={{ marginVertical: 16 }} color="#1e4fa3" />
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/product/${item.id}`)}
          >
            <Image source={{ uri: item.image_url }} style={styles.image} />
            {!item.in_stock && (
              <View style={styles.outBadge}>
                <Text style={styles.outText}>Немає в наявності</Text>
              </View>
            )}
            <View style={styles.cardBody}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.price}>{Number(item.price)} ₴</Text>
            </View>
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
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
    gap: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#e8f0fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtnActive: {
    backgroundColor: '#1e4fa3',
  },
  filterPanel: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    gap: 10,
  },
  filterTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  chipActive: {
    backgroundColor: '#1e4fa3',
  },
  chipText: {
    fontSize: 12,
    color: '#374151',
  },
  chipTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  priceRow: {
    flexDirection: 'row',
    gap: 8,
  },
  priceInput: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 13,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  grid: {
    padding: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    width: '48.5%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 125,
    backgroundColor: '#d1d5db',
  },
  outBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(220, 38, 38, 0.9)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  outText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  cardBody: {
    padding: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    height: 36,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1e4fa3',
    marginTop: 6,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 40,
  },
});
