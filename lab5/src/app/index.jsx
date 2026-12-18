import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Directory, Paths } from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';
import {
  ensureRootReady,
  formatBytes,
  resolveDirectory,
  resolveFile,
} from '../utils/fsHelper';

export default function FileManagerScreen() {
  const router = useRouter();
  const [pathParts, setPathParts] = useState([]);
  const [items, setItems] = useState([]);
  const [storage, setStorage] = useState({ total: 0, free: 0, used: 0 });

  const currentRelPath = pathParts.join('/');
  const isAtRoot = pathParts.length === 0;

  const loadDirectory = useCallback(() => {
    try {
      ensureRootReady();
      const total = Paths.totalDiskSpace || 0;
      const free = Paths.availableDiskSpace || 0;
      const used = Math.max(0, total - free);
      setStorage({ total, free, used });

      const currentDir = resolveDirectory(currentRelPath);
      const entries = currentDir.list();
      const mapped = entries.map((entry) => {
        const isDir = entry instanceof Directory;
        const itemRelPath = currentRelPath
          ? `${currentRelPath}/${entry.name}`
          : entry.name;
        return {
          uri: entry.uri,
          relPath: itemRelPath,
          name: entry.name,
          isDirectory: isDir,
          size: isDir ? 0 : entry.size || 0,
        };
      });

      mapped.sort((a, b) => {
        if (a.isDirectory !== b.isDirectory) {
          return a.isDirectory ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      });

      setItems(mapped);
    } catch (e) {
      Alert.alert('Помилка', 'Не вдалося прочитати директорію');
    }
  }, [currentRelPath]);

  useFocusEffect(
    useCallback(() => {
      loadDirectory();
    }, [loadDirectory])
  );

  const getBreadcrumb = () => {
    return ['Корінь', ...pathParts].join(' / ');
  };

  const handleOpenItem = (item) => {
    if (item.isDirectory) {
      setPathParts((prev) => [...prev, item.name]);
    } else if (item.name.toLowerCase().endsWith('.txt')) {
      router.push({
        pathname: '/file-view',
        params: { relPath: item.relPath, name: item.name },
      });
    } else {
      router.push({
        pathname: '/file-info',
        params: { relPath: item.relPath, isDir: '0' },
      });
    }
  };

  const handleGoUp = () => {
    if (pathParts.length > 0) {
      setPathParts((prev) => prev.slice(0, -1));
    }
  };

  const handleDelete = (item) => {
    Alert.alert(
      'Підтвердження видалення',
      `Видалити ${item.isDirectory ? 'папку' : 'файл'} «${item.name}»?`,
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Видалити',
          style: 'destructive',
          onPress: () => {
            try {
              const target = item.isDirectory
                ? resolveDirectory(item.relPath)
                : resolveFile(item.relPath);
              target.delete();
              loadDirectory();
            } catch (e) {
              Alert.alert('Помилка', 'Не вдалося видалити об’єкт');
            }
          },
        },
      ]
    );
  };

  const usedPercent =
    storage.total > 0 ? Math.min(100, Math.round((storage.used / storage.total) * 100)) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.storageCard}>
        <View style={styles.storageHeader}>
          <Ionicons name="hardware-chip-outline" size={20} color="#1e4fa3" />
          <Text style={styles.storageTitle}>Пам’ять пристрою ({usedPercent}% зайнято)</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${usedPercent}%` }]} />
        </View>

        <View style={styles.storageRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Загалом</Text>
            <Text style={styles.statVal}>{formatBytes(storage.total)}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Зайнято</Text>
            <Text style={styles.statVal}>{formatBytes(storage.used)}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Вільно</Text>
            <Text style={[styles.statVal, { color: '#15803d' }]}>
              {formatBytes(storage.free)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.navBar}>
        {!isAtRoot && (
          <TouchableOpacity style={styles.upBtn} onPress={handleGoUp}>
            <Ionicons name="arrow-up" size={16} color="#1e4fa3" />
            <Text style={styles.upText}>Вгору</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.breadcrumb} numberOfLines={1}>
          {getBreadcrumb()}
        </Text>
      </View>

      <View style={styles.actionsBar}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() =>
            router.push({
              pathname: '/create-modal',
              params: { mode: 'folder', relPath: currentRelPath },
            })
          }
        >
          <Ionicons name="folder-outline" size={18} color="#ffffff" />
          <Text style={styles.actionBtnText}>Нова папка</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.fileBtn]}
          onPress={() =>
            router.push({
              pathname: '/create-modal',
              params: { mode: 'file', relPath: currentRelPath },
            })
          }
        >
          <Ionicons name="document-text-outline" size={18} color="#ffffff" />
          <Text style={styles.actionBtnText}>Новий .txt</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.relPath}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Ця папка порожня</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemCard}
            onPress={() => handleOpenItem(item)}
          >
            <View
              style={[
                styles.iconWrap,
                item.isDirectory ? styles.folderIconBg : styles.fileIconBg,
              ]}
            >
              <Ionicons
                name={item.isDirectory ? 'folder' : 'document-text'}
                size={22}
                color={item.isDirectory ? '#1e4fa3' : '#15803d'}
              />
            </View>

            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.itemMeta}>
                {item.isDirectory ? 'Папка' : formatBytes(item.size)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.iconAction}
              onPress={() =>
                router.push({
                  pathname: '/file-info',
                  params: {
                    relPath: item.relPath,
                    isDir: item.isDirectory ? '1' : '0',
                  },
                })
              }
            >
              <Ionicons name="information-circle-outline" size={22} color="#1e4fa3" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconAction}
              onPress={() => handleDelete(item)}
            >
              <Ionicons name="trash-outline" size={20} color="#dc2626" />
            </TouchableOpacity>
          </TouchableOpacity>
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
  storageCard: {
    backgroundColor: '#ffffff',
    margin: 14,
    marginBottom: 10,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
  },
  storageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  storageTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1e4fa3',
  },
  storageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: '#6b7280',
  },
  statVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginTop: 2,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
    gap: 10,
  },
  upBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#e8f0fe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  upText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e4fa3',
  },
  breadcrumb: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  actionsBar: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#1e4fa3',
    paddingVertical: 10,
    borderRadius: 10,
  },
  fileBtn: {
    backgroundColor: '#15803d',
  },
  actionBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 40,
    fontSize: 14,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  folderIconBg: {
    backgroundColor: '#e8f0fe',
  },
  fileIconBg: {
    backgroundColor: '#dcfce7',
  },
  itemInfo: {
    flex: 1,
    marginRight: 8,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  itemMeta: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  iconAction: {
    padding: 6,
  },
});
