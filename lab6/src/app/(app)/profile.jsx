import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { Ionicons } from '@expo/vector-icons';
import { db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
  const { user, logout, deleteAccount } = useAuth();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [saving, setSaving] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      if (!user?.uid) return;
      try {
        const ref = doc(db, 'users', user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          setName(data.name || '');
          setAge(data.age ? String(data.age) : '');
          setCity(data.city || '');
        }
      } catch (e) {
        Alert.alert('Помилка', e.message || 'Не вдалося завантажити профіль');
      } finally {
        setLoadingProfile(false);
      }
    }
    loadProfile();
  }, [user]);

  const handleSave = async () => {
    if (!user?.uid) return;
    setSaving(true);
    try {
      const ref = doc(db, 'users', user.uid);
      const snap = await getDoc(ref);
      const payload = {
        name: name.trim(),
        age: age.trim(),
        city: city.trim(),
        email: user.email || '',
        updatedAt: new Date().toISOString(),
      };
      if (snap.exists()) {
        await updateDoc(ref, payload);
      } else {
        await setDoc(ref, payload);
      }
      Alert.alert('Успішно', 'Дані профілю збережено у Cloud Firestore');
    } catch (e) {
      Alert.alert('Помилка збереження', e.message || 'Не вдалося оновити профіль');
    } finally {
      setSaving(false);
    }
  };

  const handleAskDelete = () => {
    Alert.alert(
      'Видалити акаунт',
      'Ваш обліковий запис та документ у Firestore будуть видалені назавжди. Продовжити?',
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Так, продовжити',
          style: 'destructive',
          onPress: () => {
            setConfirmPassword('');
            setDeleteModalOpen(true);
          },
        },
      ]
    );
  };

  const handleConfirmDelete = async () => {
    if (!confirmPassword) {
      Alert.alert('Помилка', 'Введіть пароль для підтвердження');
      return;
    }
    setDeleting(true);
    try {
      await deleteAccount(confirmPassword);
      setDeleteModalOpen(false);
    } catch (e) {
      Alert.alert('Помилка видалення', e.message || 'Невірний пароль або помилка');
    } finally {
      setDeleting(false);
    }
  };

  if (loadingProfile) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e4fa3" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color="#1e4fa3" />
        </View>
        <Text style={styles.emailText}>{user?.email}</Text>
        <Text style={styles.uidText}>UID: {user?.uid}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Персональні дані (Firestore)</Text>

        <Text style={styles.label}>Ім’я</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Введіть ім’я"
        />

        <Text style={styles.label}>Вік</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          placeholder="Наприклад: 19"
        />

        <Text style={styles.label}>Місто</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Наприклад: Житомир"
        />

        <TouchableOpacity
          style={styles.saveBtn}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.btnText}>Зберегти профіль</Text>
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Ionicons name="log-out-outline" size={20} color="#1e4fa3" />
        <Text style={styles.logoutText}>Вийти із системи</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteBtn} onPress={handleAskDelete}>
        <Ionicons name="trash-outline" size={20} color="#ffffff" />
        <Text style={styles.btnText}>Видалити акаунт</Text>
      </TouchableOpacity>

      <Modal visible={deleteModalOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Повторна автентифікація</Text>
            <Text style={styles.modalDesc}>
              Для видалення облікового запису введіть ваш поточний пароль:
            </Text>

            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="Поточний пароль"
            />

            <View style={styles.modalRow}>
              <TouchableOpacity
                style={styles.cancelModalBtn}
                onPress={() => setDeleteModalOpen(false)}
              >
                <Text style={styles.cancelModalText}>Скасувати</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmModalBtn}
                onPress={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text style={styles.btnText}>Видалити</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 30,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#e8f0fe',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emailText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  uidText: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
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
  saveBtn: {
    backgroundColor: '#1e4fa3',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  logoutBtn: {
    backgroundColor: '#e8f0fe',
    borderRadius: 10,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  logoutText: {
    color: '#1e4fa3',
    fontSize: 15,
    fontWeight: '700',
  },
  deleteBtn: {
    backgroundColor: '#dc2626',
    borderRadius: 10,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  modalDesc: {
    fontSize: 13,
    color: '#4b5563',
    marginBottom: 14,
  },
  modalRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  cancelModalBtn: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelModalText: {
    color: '#374151',
    fontWeight: '700',
  },
  confirmModalBtn: {
    flex: 1,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
});
