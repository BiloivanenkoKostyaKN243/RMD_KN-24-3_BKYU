import React, { useCallback } from 'react';
import { View, Text, VirtualizedList, StyleSheet } from 'react-native';
import { useAdmin } from '../../context/AdminContext';

const LOG_ROW_HEIGHT = 86;

export default function LogsScreen() {
  const { logs } = useAdmin();

  const getItem = useCallback((data, index) => data[index], []);
  const getItemCount = useCallback((data) => data.length, []);
  const getItemLayout = useCallback(
    (_, index) => ({
      length: LOG_ROW_HEIGHT,
      offset: LOG_ROW_HEIGHT * index,
      index,
    }),
    []
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topText}>Усього подій у журналі: {logs.length}</Text>
      </View>

      <VirtualizedList
        data={logs}
        initialNumToRender={12}
        getItem={getItem}
        getItemCount={getItemCount}
        getItemLayout={getItemLayout}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.action}>{item.action}</Text>
              <Text style={styles.time}>{item.timestamp}</Text>
            </View>
            <Text style={styles.details} numberOfLines={2}>
              {item.details}
            </Text>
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
  topBar: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  topText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4b5563',
  },
  card: {
    height: 74,
    marginHorizontal: 14,
    marginVertical: 6,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  action: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e4fa3',
  },
  time: {
    fontSize: 11,
    color: '#9ca3af',
  },
  details: {
    fontSize: 13,
    color: '#374151',
  },
});
