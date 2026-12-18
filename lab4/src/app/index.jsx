import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  Gesture,
  GestureDetector,
  Directions,
} from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';

export default function ClickerScreen() {
  const {
    score,
    tasks,
    lastAction,
    showHints,
    accentColor,
    handleSingleTap,
    handleDoubleTap,
    handleLongPress,
    handlePan,
    handleFling,
    handlePinch,
  } = useGame();

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [savedOffset, setSavedOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [savedScale, setSavedScale] = useState(1);

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(250)
    .runOnJS(true)
    .onEnd((_, success) => {
      if (success) {
        handleDoubleTap();
      }
    });

  const singleTap = Gesture.Tap()
    .numberOfTaps(1)
    .maxDuration(250)
    .runOnJS(true)
    .onEnd((_, success) => {
      if (success) {
        handleSingleTap();
      }
    });

  const longPress = Gesture.LongPress()
    .minDuration(3000)
    .runOnJS(true)
    .onEnd((_, success) => {
      if (success) {
        handleLongPress();
      }
    });

  const flingRight = Gesture.Fling()
    .direction(Directions.RIGHT)
    .runOnJS(true)
    .onEnd((_, success) => {
      if (success) {
        handleFling('right');
      }
    });

  const flingLeft = Gesture.Fling()
    .direction(Directions.LEFT)
    .runOnJS(true)
    .onEnd((_, success) => {
      if (success) {
        handleFling('left');
      }
    });

  const pan = Gesture.Pan()
    .minDistance(15)
    .runOnJS(true)
    .onUpdate((e) => {
      const nextX = Math.max(-110, Math.min(110, savedOffset.x + e.translationX));
      const nextY = Math.max(-110, Math.min(110, savedOffset.y + e.translationY));
      setOffset({ x: nextX, y: nextY });
    })
    .onEnd((e) => {
      const nextX = Math.max(-110, Math.min(110, savedOffset.x + e.translationX));
      const nextY = Math.max(-110, Math.min(110, savedOffset.y + e.translationY));
      setSavedOffset({ x: nextX, y: nextY });
      handlePan();
    });

  const pinch = Gesture.Pinch()
    .runOnJS(true)
    .onUpdate((e) => {
      const nextScale = Math.max(0.6, Math.min(1.8, savedScale * e.scale));
      setScale(nextScale);
    })
    .onEnd((e) => {
      const nextScale = Math.max(0.6, Math.min(1.8, savedScale * e.scale));
      setSavedScale(nextScale);
      handlePinch();
    });

  const tapGroup = Gesture.Exclusive(doubleTap, singleTap);
  const moveGroup = Gesture.Race(flingRight, flingLeft, pan);
  const composed = Gesture.Simultaneous(
    Gesture.Exclusive(longPress, tapGroup),
    moveGroup,
    pinch
  );

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <View style={styles.container}>
      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>РАХУНОК</Text>
        <Text style={[styles.scoreValue, { color: accentColor }]}>{score}</Text>
        <Text style={styles.taskSummary}>
          Виконано завдань: {completedCount} з {tasks.length}
        </Text>
      </View>

      <View style={styles.actionBanner}>
        <Text style={styles.actionText}>{lastAction}</Text>
      </View>

      <View style={styles.playArea}>
        <GestureDetector gesture={composed}>
          <View
            style={[
              styles.clickTarget,
              {
                backgroundColor: accentColor,
                transform: [
                  { translateX: offset.x },
                  { translateY: offset.y },
                  { scale },
                ],
              },
            ]}
          >
            <Ionicons name="flash" size={44} color="#ffffff" />
            <Text style={styles.targetText}>TAP</Text>
          </View>
        </GestureDetector>
      </View>

      {showHints && (
        <View style={styles.hintsBox}>
          <Text style={styles.hintsTitle}>Доступні жести:</Text>
          <Text style={styles.hintItem}>• Клік (+1) / Подвійний клік (+2)</Text>
          <Text style={styles.hintItem}>• Утримання 3 сек (+10)</Text>
          <Text style={styles.hintItem}>• Перетягування (Pan) / Свайп вліво-вправо (+3..12)</Text>
          <Text style={styles.hintItem}>• Масштабування двома пальцями (Pinch, +5)</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  scoreCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
  },
  scoreLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
    letterSpacing: 1,
  },
  scoreValue: {
    fontSize: 44,
    fontWeight: '800',
    marginVertical: 2,
  },
  taskSummary: {
    fontSize: 13,
    color: '#4b5563',
  },
  actionBanner: {
    backgroundColor: '#e8f0fe',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 12,
    alignItems: 'center',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e4fa3',
  },
  playArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  clickTarget: {
    width: 144,
    height: 144,
    borderRadius: 72,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    borderWidth: 5,
    borderColor: '#ffffff',
  },
  targetText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  hintsBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  hintsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  hintItem: {
    fontSize: 12,
    color: '#4b5563',
    marginTop: 2,
  },
});
