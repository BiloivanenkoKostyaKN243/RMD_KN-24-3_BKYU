import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { supabase } from '../../lib/supabase';

const STATUS_LABELS = {
  new: 'Нове',
  confirmed: 'Підтверджено',
  shipped: 'Відправлено',
  done: 'Виконано',
  cancelled: 'Скасовано',
};

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      Alert.alert('Помилка', error.message);
    } else {
      setOrders(data || []);
    }
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [loadOrders])
  );

  if (loading && orders.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e4fa3" />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.listContent}
      data={orders}
      refreshing={loading}
      onRefresh={loadOrders}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={
        <Text style={styles.emptyText}>У вас ще немає замовлень</Text>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.orderId}>Замовлення #{item.id}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {STATUS_LABELS[item.status] || item.status}
              </Text>
            </View>
          </View>

          <Text style={styles.date}>
            {new Date(item.created_at).toLocaleString('uk-UA')}
          </Text>

          <View style={styles.itemsBox}>
            {(item.items || []).map((pos, idx) => (
              <Text key={idx} style={styles.posLine}>
                • {pos.title} × {pos.quantity} ({pos.price * pos.quantity} ₴)
              </Text>
            ))}
          </View>

          <Text style={styles.delivery}>Доставка: {item.address}</Text>
          <Text style={styles.delivery}>Телефон: {item.phone}</Text>

          <Text style={styles.total}>Сума: {Number(item.total)} ₴</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  listContent: {
    padding: 14,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 40,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  statusBadge: {
    backgroundColor: '#e8f0fe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e4fa3',
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  itemsBox: {
    marginVertical: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6',
  },
  posLine: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 4,
  },
  delivery: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  total: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1e4fa3',
    marginTop: 8,
  },
});
