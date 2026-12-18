import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useCart } from '../../context/CartContext';

export default function CartScreen() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, clearCart, total } = useCart();

  const [phone, setPhone] = useState('+380671234567');
  const [address, setAddress] = useState('м. Житомир, вул. Чуднівська, 103');
  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Кошик порожній', 'Додайте товари перед оформленням');
      return;
    }
    if (!phone.trim() || !address.trim()) {
      Alert.alert('Помилка', 'Вкажіть телефон та адресу доставки');
      return;
    }

    setSubmitting(true);
    try {
      const orderItems = items.map((i) => ({
        product_id: i.product_id,
        title: i.title,
        price: i.price,
        quantity: i.quantity,
      }));

      const { error } = await supabase.from('orders').insert({
        items: orderItems,
        total,
        phone: phone.trim(),
        address: address.trim(),
      });

      if (error) {
        Alert.alert('Помилка оформлення', error.message);
        return;
      }

      clearCart();
      Alert.alert('Замовлення оформлено', 'Ви можете переглянути його у вкладці «Замовлення»');
      router.push('/(shop)/orders');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyWrap}>
        <Ionicons name="cart-outline" size={56} color="#9ca3af" />
        <Text style={styles.emptyTitle}>Ваш кошик порожній</Text>
        <Text style={styles.emptySub}>Оберіть товари в каталозі, щоб оформити замовлення</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {items.map((item) => (
        <View key={item.product_id} style={styles.itemCard}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemPrice}>
              {item.price} ₴ × {item.quantity} = {item.price * item.quantity} ₴
            </Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => updateQuantity(item.product_id, -1)}
            >
              <Text style={styles.smallBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qty}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => updateQuantity(item.product_id, 1)}
            >
              <Text style={styles.smallBtnText}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeItem(item.product_id)}>
              <Ionicons name="trash-outline" size={20} color="#dc2626" />
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={styles.summaryCard}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Разом до сплати:</Text>
          <Text style={styles.totalValue}>{total} ₴</Text>
        </View>

        <Text style={styles.label}>Телефон</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="+380..."
        />

        <Text style={styles.label}>Адреса доставки</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholder="Місто, вулиця, відділення"
        />

        <TouchableOpacity
          style={styles.orderBtn}
          onPress={handleCheckout}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.orderBtnText}>Оформити замовлення</Text>
          )}
        </TouchableOpacity>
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
    padding: 14,
    paddingBottom: 30,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 6,
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemInfo: {
    flex: 1,
    marginRight: 10,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  itemPrice: {
    fontSize: 13,
    color: '#1e4fa3',
    fontWeight: '600',
    marginTop: 4,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  smallBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  qty: {
    fontSize: 14,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1e4fa3',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  orderBtn: {
    backgroundColor: '#15803d',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  orderBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
