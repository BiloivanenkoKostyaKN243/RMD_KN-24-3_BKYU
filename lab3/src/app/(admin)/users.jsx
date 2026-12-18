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
import { useAdmin } from '../../context/AdminContext';

const USER_ROW_HEIGHT = 96;

export default function UsersScreen() {
  const router = useRouter();
  const { users, usersFilter, toggleUserStatus } = useAdmin();

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (usersFilter.status !== 'Усі' && u.status !== usersFilter.status) {
        return false;
      }
      if (usersFilter.role !== 'Усі' && u.role !== usersFilter.role) {
        return false;
      }
      return true;
    });
  }, [users, usersFilter]);

  const getItem = useCallback((data, index) => data[index], []);
  const getItemCount = useCallback((data) => data.length, []);
  const getItemLayout = useCallback(
    (_, index) => ({
      length: USER_ROW_HEIGHT,
      offset: USER_ROW_HEIGHT * index,
      index,
    }),
    []
  );

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <Text style={styles.countText}>Користувачів: {filteredUsers.length}</Text>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => router.push('/filter-modal?type=users')}
        >
          <Ionicons name="filter" size={18} color="#1e4fa3" />
          <Text style={styles.filterText}>Фільтр</Text>
        </TouchableOpacity>
      </View>

      <VirtualizedList
        data={filteredUsers}
        initialNumToRender={12}
        getItem={getItem}
        getItemCount={getItemCount}
        getItemLayout={getItemLayout}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isActive = item.status === 'Активний';
          return (
            <View style={styles.card}>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.email}>{item.email}</Text>
                <Text style={styles.role}>Роль: {item.role}</Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.statusBtn,
                  isActive ? styles.activeBtn : styles.blockedBtn,
                ]}
                onPress={() => toggleUserStatus(item.id)}
              >
                <Text
                  style={[
                    styles.statusText,
                    isActive ? styles.activeText : styles.blockedText,
                  ]}
                >
                  {item.status}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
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
  countText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#e8f0fe',
  },
  filterText: {
    color: '#1e4fa3',
    fontWeight: '600',
    fontSize: 14,
  },
  card: {
    height: 84,
    marginHorizontal: 14,
    marginVertical: 6,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  info: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  email: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  role: {
    fontSize: 12,
    color: '#1e4fa3',
    fontWeight: '600',
    marginTop: 2,
  },
  statusBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  activeBtn: {
    backgroundColor: '#dcfce7',
  },
  blockedBtn: {
    backgroundColor: '#fee2e2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  activeText: {
    color: '#15803d',
  },
  blockedText: {
    color: '#dc2626',
  },
});
