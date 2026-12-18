import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Directory, File } from 'expo-file-system';
import { resolveDirectory } from '../utils/fsHelper';

export default function CreateModalScreen() {
  const { mode, relPath } = useLocalSearchParams();
  const router = useRouter();
  const isFolder = mode === 'folder';

  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  const handleCreate = () => {
    const cleanName = name.trim();
    if (!cleanName) {
      Alert.alert('Помилка', 'Введіть назву');
      return;
    }

    try {
      const parentDir = resolveDirectory(relPath ? String(relPath) : '');
      if (isFolder) {
        const newDir = new Directory(parentDir, cleanName);
        if (newDir.exists) {
          Alert.alert('Помилка', 'Папка з такою назвою вже існує');
          return;
        }
        newDir.create();
      } else {
        const fileName = cleanName.toLowerCase().endsWith('.txt')
          ? cleanName
          : `${cleanName}.txt`;
        const newFile = new File(parentDir, fileName);
        if (newFile.exists) {
          Alert.alert('Помилка', 'Файл із такою назвою вже існує');
          return;
        }
        newFile.create();
        newFile.write(content);
      }
      router.back();
    } catch (e) {
      Alert.alert('Помилка', 'Не вдалося створити об’єкт');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {isFolder ? 'Створення нової папки' : 'Створення текстового файлу (.txt)'}
      </Text>

      <Text style={styles.label}>
        {isFolder ? 'Назва папки' : 'Назва файлу'}
      </Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder={isFolder ? 'Наприклад: Проєкти' : 'Наприклад: report.txt'}
      />

      {!isFolder && (
        <>
          <Text style={styles.label}>Початковий вміст</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={content}
            onChangeText={setContent}
            multiline
            placeholder="Введіть текст файлу..."
          />
        </>
      )}

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelText}>Скасувати</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createBtn} onPress={handleCreate}>
          <Text style={styles.createText}>Створити</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 18,
  },
  heading: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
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
    fontSize: 15,
    color: '#111827',
  },
  textArea: {
    height: 140,
    textAlignVertical: 'top',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelText: {
    color: '#374151',
    fontWeight: '700',
  },
  createBtn: {
    flex: 1,
    backgroundColor: '#1e4fa3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  createText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
