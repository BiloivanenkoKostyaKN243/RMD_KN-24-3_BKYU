import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase';
import { useCart } from '../../context/CartContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function loadProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', Number(id))
        .single();

      if (error) {
        Alert.alert('Помилка', error.message);
      } else {
        setProduct(data);
      }
      setLoading(false);
    }
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e4fa3" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Товар не знайдено</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    Alert.alert('Додано в кошик', `${product.title} (${quantity} шт.)`, [
      { text: 'Продовжити' },
      { text: 'До кошика', onPress: () => router.push('/(shop)/cart') },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: product.image_url }} style={styles.image} />

      <View style={styles.row}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={[styles.stock, !product.in_stock && styles.outStock]}>
          {product.in_stock ? 'В наявності' : 'Немає в наявності'}
        </Text>
      </View>

      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>{Number(product.price)} ₴</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <View style={styles.qtyRow}>
        <Text style={styles.qtyLabel}>Кількість:</Text>
        <View style={styles.qtyControls}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => q + 1)}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.addBtn, !product.in_stock && styles.addBtnDisabled]}
        disabled={!product.in_stock}
        onPress={handleAddToCart}
      >
        <Text style={styles.addBtnText}>
          {product.in_stock
            ? `Додати в кошик • ${Number(product.price) * quantity} ₴`
            : 'Немає в наявності'}
        </Text>
      </TouchableOpacity>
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
  image: {
    width: '100%',
    height: 240,
    borderRadius: 14,
    backgroundColor: '#d1d5db',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e4fa3',
    textTransform: 'uppercase',
  },
  stock: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803d',
  },
  outStock: {
    color: '#dc2626',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1e4fa3',
    marginVertical: 8,
  },
  desc: {
    fontSize: 15,
    color: '#4b5563',
    lineHeight: 22,
    marginBottom: 20,
  },
  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 12,
    marginBottom: 18,
  },
  qtyLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  qtyValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  addBtn: {
    backgroundColor: '#1e4fa3',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  addBtnDisabled: {
    backgroundColor: '#9ca3af',
  },
  addBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
