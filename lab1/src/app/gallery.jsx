import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GALLERY_DATA } from '../data/mockData';

export default function GalleryScreen() {
  const [isGrid, setIsGrid] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.heading}>Фотогалерея</Text>

        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, isGrid && styles.toggleBtnActive]}
            onPress={() => setIsGrid(true)}
          >
            <Ionicons
              name="grid-outline"
              size={18}
              color={isGrid ? '#ffffff' : '#6b7280'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, !isGrid && styles.toggleBtnActive]}
            onPress={() => setIsGrid(false)}
          >
            <Ionicons
              name="list-outline"
              size={18}
              color={!isGrid ? '#ffffff' : '#6b7280'}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={isGrid ? styles.gridContainer : styles.listContainer}>
          {GALLERY_DATA.map((photo) => (
            <View
              key={photo.id}
              style={isGrid ? styles.gridItem : styles.listItem}
            >
              <Image
                source={{ uri: photo.uri }}
                style={isGrid ? styles.gridImage : styles.listImage}
              />
              {!isGrid && <Text style={styles.caption}>{photo.title}</Text>}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 6,
  },
  toggleBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleBtnActive: {
    backgroundColor: '#1e4fa3',
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 16,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48.5%',
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  gridImage: {
    width: '100%',
    height: 118,
    backgroundColor: '#d1d5db',
  },
  listContainer: {
    flexDirection: 'column',
  },
  listItem: {
    width: '100%',
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
  },
  listImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#d1d5db',
  },
  caption: {
    padding: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
});
