import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAdmin } from '../context/AdminContext';
import {
  NEWS_CATEGORIES,
  NEWS_STATUSES,
  USER_ROLES,
  USER_STATUSES,
} from '../data/initialData';

export default function FilterModalScreen() {
  const { type } = useLocalSearchParams();
  const router = useRouter();
  const { newsFilter, setNewsFilter, usersFilter, setUsersFilter } = useAdmin();

  const isUsers = type === 'users';

  const handleReset = () => {
    if (isUsers) {
      setUsersFilter({ status: 'Усі', role: 'Усі' });
    } else {
      setNewsFilter({ category: 'Усі', status: 'Усі' });
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>
        {isUsers ? 'Фільтр користувачів' : 'Фільтр новин'}
      </Text>

      {isUsers ? (
        <>
          <Text style={styles.label}>Статус</Text>
          <View style={styles.chipRow}>
            {['Усі', ...USER_STATUSES].map((st) => (
              <TouchableOpacity
                key={st}
                style={[styles.chip, usersFilter.status === st && styles.chipActive]}
                onPress={() => setUsersFilter((prev) => ({ ...prev, status: st }))}
              >
                <Text
                  style={[
                    styles.chipText,
                    usersFilter.status === st && styles.chipTextActive,
                  ]}
                >
                  {st}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Роль</Text>
          <View style={styles.chipRow}>
            {['Усі', ...USER_ROLES].map((role) => (
              <TouchableOpacity
                key={role}
                style={[styles.chip, usersFilter.role === role && styles.chipActive]}
                onPress={() => setUsersFilter((prev) => ({ ...prev, role }))}
              >
                <Text
                  style={[
                    styles.chipText,
                    usersFilter.role === role && styles.chipTextActive,
                  ]}
                >
                  {role}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      ) : (
        <>
          <Text style={styles.label}>Категорія</Text>
          <View style={styles.chipRow}>
            {['Усі', ...NEWS_CATEGORIES].map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, newsFilter.category === cat && styles.chipActive]}
                onPress={() => setNewsFilter((prev) => ({ ...prev, category: cat }))}
              >
                <Text
                  style={[
                    styles.chipText,
                    newsFilter.category === cat && styles.chipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Статус</Text>
          <View style={styles.chipRow}>
            {['Усі', ...NEWS_STATUSES].map((st) => (
              <TouchableOpacity
                key={st}
                style={[styles.chip, newsFilter.status === st && styles.chipActive]}
                onPress={() => setNewsFilter((prev) => ({ ...prev, status: st }))}
              >
                <Text
                  style={[
                    styles.chipText,
                    newsFilter.status === st && styles.chipTextActive,
                  ]}
                >
                  {st}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetText}>Скинути</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyBtn} onPress={() => router.back()}>
          <Text style={styles.applyText}>Застосувати</Text>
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
    padding: 18,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 12,
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  chipActive: {
    backgroundColor: '#1e4fa3',
    borderColor: '#1e4fa3',
  },
  chipText: {
    fontSize: 13,
    color: '#374151',
  },
  chipTextActive: {
    color: '#ffffff',
    fontWeight: '600',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
  },
  resetBtn: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetText: {
    color: '#374151',
    fontWeight: '700',
  },
  applyBtn: {
    flex: 1,
    backgroundColor: '#1e4fa3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  applyText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
