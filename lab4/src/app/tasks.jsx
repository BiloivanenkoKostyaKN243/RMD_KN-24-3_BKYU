import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';

export default function TasksScreen() {
  const { tasks } = useGame();
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.headerText}>
          Прогрес: {doneCount} / {tasks.length} виконано
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.card, item.done && styles.cardDone]}>
            <View style={styles.iconWrap}>
              <Ionicons
                name={item.done ? 'checkmark-circle' : 'ellipse-outline'}
                size={26}
                color={item.done ? '#15803d' : '#9ca3af'}
              />
            </View>
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.detail}>{item.detail}</Text>
            </View>
            <View style={[styles.badge, item.done ? styles.badgeDone : styles.badgePending]}>
              <Text style={[styles.badgeText, item.done ? styles.textDone : styles.textPending]}>
                {item.done ? 'Виконано' : 'В процесі'}
              </Text>
            </View>
          </View>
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
  headerBox: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e4fa3',
  },
  listContent: {
    padding: 14,
    gap: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardDone: {
    borderColor: '#bbf7d0',
    backgroundColor: '#f0fdf4',
  },
  iconWrap: {
    marginRight: 10,
  },
  info: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  detail: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeDone: {
    backgroundColor: '#dcfce7',
  },
  badgePending: {
    backgroundColor: '#e5e7eb',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textDone: {
    color: '#15803d',
  },
  textPending: {
    color: '#4b5563',
  },
});
