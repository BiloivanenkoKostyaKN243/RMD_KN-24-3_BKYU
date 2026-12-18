import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { resolveFile } from '../utils/fsHelper';

export default function FileViewScreen() {
  const { relPath, name } = useLocalSearchParams();
  const router = useRouter();
  const [text, setText] = useState('');

  useEffect(() => {
    async function loadText() {
      try {
        const file = resolveFile(String(relPath));
        const content = await file.text();
        setText(content);
      } catch (e) {
        Alert.alert('Помилка', 'Не вдалося зчитати файл');
      }
    }
    loadText();
  }, [relPath]);

  const handleSave = () => {
    try {
      const file = resolveFile(String(relPath));
      file.write(text);
      Alert.alert('Збережено', `Зміни у файлі «${name}» збережено`);
    } catch (e) {
      Alert.alert('Помилка', 'Не вдалося зберегти файл');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.fileName}>{name}</Text>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: '/file-info',
              params: { relPath: String(relPath), isDir: '0' },
            })
          }
        >
          <Text style={styles.infoLink}>Деталі</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.editor}
        value={text}
        onChangeText={setText}
        multiline
        placeholder="Вміст текстового файлу..."
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Зберегти зміни</Text>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  fileName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  infoLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e4fa3',
  },
  editor: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 14,
    fontSize: 15,
    color: '#111827',
    textAlignVertical: 'top',
  },
  saveBtn: {
    backgroundColor: '#1e4fa3',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 14,
  },
  saveBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
