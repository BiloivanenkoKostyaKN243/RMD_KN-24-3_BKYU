import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAdmin } from '../context/AdminContext';
import { NEWS_CATEGORIES, NEWS_STATUSES } from '../data/initialData';

export default function NewsModalScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { news, addNews, updateNews } = useAdmin();

  const existing = id ? news.find((n) => n.id === String(id)) : null;

  const [title, setTitle] = useState(existing ? existing.title : '');
  const [category, setCategory] = useState(existing ? existing.category : NEWS_CATEGORIES[0]);
  const [status, setStatus] = useState(existing ? existing.status : NEWS_STATUSES[0]);
  const [imageUrl, setImageUrl] = useState(
    existing ? existing.imageUrl : 'https://picsum.photos/seed/new-article/500/300'
  );
  const [text, setText] = useState(existing ? existing.text : '');

  const handleSave = () => {
    if (!title.trim() || !text.trim()) {
      Alert.alert('Помилка', 'Заповніть заголовок та текст новини');
      return;
    }

    const payload = {
      title: title.trim(),
      category,
      status,
      imageUrl: imageUrl.trim(),
      text: text.trim(),
    };

    if (existing) {
      updateNews(existing.id, payload);
    } else {
      addNews(payload);
    }

    router.back();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>
        {existing ? 'Редагування новини' : 'Створення нової публікації'}
      </Text>

      <Text style={styles.label}>Заголовок</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Введіть заголовок новини"
      />

      <Text style={styles.label}>Категорія</Text>
      <View style={styles.chipRow}>
        {NEWS_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, category === cat && styles.chipActive]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Статус</Text>
      <View style={styles.chipRow}>
        {NEWS_STATUSES.map((st) => (
          <TouchableOpacity
            key={st}
            style={[styles.chip, status === st && styles.chipActive]}
            onPress={() => setStatus(st)}
          >
            <Text style={[styles.chipText, status === st && styles.chipTextActive]}>
              {st}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Посилання на зображення (URL)</Text>
      <TextInput
        style={styles.input}
        value={imageUrl}
        onChangeText={setImageUrl}
        autoCapitalize="none"
        placeholder="https://..."
      />

      <Text style={styles.label}>Текст новини</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={text}
        onChangeText={setText}
        multiline
        placeholder="Введіть повний текст новини"
      />

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelText}>Скасувати</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>Зберегти</Text>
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
    padding: 16,
    paddingBottom: 30,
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
    marginTop: 12,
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
    color: '#111827',
  },
  textArea: {
    height: 110,
    textAlignVertical: 'top',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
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
  saveBtn: {
    flex: 1,
    backgroundColor: '#1e4fa3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
