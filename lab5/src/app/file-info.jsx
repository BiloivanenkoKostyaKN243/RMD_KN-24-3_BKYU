import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  formatBytes,
  formatDate,
  getFileTypeLabel,
  resolveDirectory,
  resolveFile,
} from '../utils/fsHelper';

export default function FileInfoScreen() {
  const { relPath, isDir } = useLocalSearchParams();
  const router = useRouter();
  const isDirectory = isDir === '1';

  const details = useMemo(() => {
    const target = isDirectory
      ? resolveDirectory(String(relPath))
      : resolveFile(String(relPath));
    const info = target.info();
    return {
      name: target.name,
      type: getFileTypeLabel(target.name, isDirectory),
      size: isDirectory ? '—' : formatBytes(info.size || target.size || 0),
      modified: formatDate(info.modificationTime || target.modificationTime),
      uri: target.uri,
    };
  }, [relPath, isDirectory]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Назва</Text>
        <Text style={styles.value}>{details.name}</Text>

        <Text style={styles.label}>Тип</Text>
        <Text style={styles.value}>{details.type}</Text>

        <Text style={styles.label}>Розмір</Text>
        <Text style={styles.value}>{details.size}</Text>

        <Text style={styles.label}>Дата останньої модифікації</Text>
        <Text style={styles.value}>{details.modified}</Text>

        <Text style={styles.label}>Шлях (URI)</Text>
        <Text style={styles.uriText}>{details.uri}</Text>
      </View>

      <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
        <Text style={styles.closeText}>Закрити</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 10,
  },
  value: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginTop: 2,
  },
  uriText: {
    fontSize: 12,
    color: '#4b5563',
    marginTop: 2,
  },
  closeBtn: {
    backgroundColor: '#1e4fa3',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 18,
  },
  closeText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
