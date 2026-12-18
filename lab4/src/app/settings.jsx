import React from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  Alert,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';

const COLORS = [
  { name: 'Синій', hex: '#1e4fa3' },
  { name: 'Зелений', hex: '#15803d' },
  { name: 'Фіолетовий', hex: '#7c3aed' },
  { name: 'Помаранчевий', hex: '#ea580c' },
];

export default function SettingsScreen() {
  const {
    score,
    stats,
    showHints,
    setShowHints,
    accentColor,
    setAccentColor,
    resetProgress,
  } = useGame();

  const handleReset = () => {
    Alert.alert(
      'Скидання прогресу',
      'Ви дійсно хочете обнулити очки та виконані завдання?',
      [
        { text: 'Скасувати', style: 'cancel' },
        { text: 'Скинути', style: 'destructive', onPress: resetProgress },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Загальні параметри</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Показувати підказки жестів</Text>
          <Switch
            value={showHints}
            onValueChange={setShowHints}
            trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
            thumbColor={showHints ? accentColor : '#f3f4f6'}
          />
        </View>

        <Text style={[styles.label, { marginTop: 14, marginBottom: 8 }]}>
          Колір інтерфейсу
        </Text>
        <View style={styles.colorRow}>
          {COLORS.map((c) => (
            <TouchableOpacity
              key={c.hex}
              style={[
                styles.colorBtn,
                { backgroundColor: c.hex },
                accentColor === c.hex && styles.colorSelected,
              ]}
              onPress={() => setAccentColor(c.hex)}
            >
              {accentColor === c.hex && (
                <Ionicons name="checkmark" size={18} color="#ffffff" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Статистика сесії</Text>
        <Text style={styles.statLine}>Поточний рахунок: {score}</Text>
        <Text style={styles.statLine}>Одиночних кліків: {stats.taps}</Text>
        <Text style={styles.statLine}>Подвійних кліків: {stats.doubleTaps}</Text>
        <Text style={styles.statLine}>Утримань (3 сек): {stats.longPresses}</Text>
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Ionicons name="refresh" size={20} color="#ffffff" />
        <Text style={styles.resetText}>Скинути прогрес</Text>
      </TouchableOpacity>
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
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colorBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorSelected: {
    borderWidth: 3,
    borderColor: '#111827',
  },
  statLine: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 6,
  },
  resetBtn: {
    backgroundColor: '#dc2626',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  resetText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
