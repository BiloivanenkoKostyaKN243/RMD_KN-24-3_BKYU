import React, { createContext, useContext, useState } from 'react';

const GameContext = createContext(null);

const INITIAL_STATS = {
  taps: 0,
  doubleTaps: 0,
  longPresses: 0,
  panned: false,
  swipedRight: false,
  swipedLeft: false,
  pinched: false,
};

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [lastAction, setLastAction] = useState('Торкніться об’єкта, щоб почати');
  const [showHints, setShowHints] = useState(true);
  const [accentColor, setAccentColor] = useState('#1e4fa3');

  const handleSingleTap = () => {
    setScore((prev) => prev + 1);
    setStats((prev) => ({ ...prev, taps: prev.taps + 1 }));
    setLastAction('Одиночний клік: +1 очко');
  };

  const handleDoubleTap = () => {
    setScore((prev) => prev + 2);
    setStats((prev) => ({ ...prev, doubleTaps: prev.doubleTaps + 1 }));
    setLastAction('Подвійний клік: +2 очки');
  };

  const handleLongPress = () => {
    setScore((prev) => prev + 10);
    setStats((prev) => ({ ...prev, longPresses: prev.longPresses + 1 }));
    setLastAction('Утримання 3 сек: +10 бонусних очок');
  };

  const handlePan = () => {
    setStats((prev) => (prev.panned ? prev : { ...prev, panned: true }));
    setLastAction('Об’єкт перетягнуто по екрану');
  };

  const handleFling = (direction) => {
    const bonus = Math.floor(Math.random() * 10) + 3;
    setScore((prev) => prev + bonus);
    setStats((prev) => ({
      ...prev,
      swipedRight: direction === 'right' ? true : prev.swipedRight,
      swipedLeft: direction === 'left' ? true : prev.swipedLeft,
    }));
    const dirLabel = direction === 'right' ? 'вправо' : 'вліво';
    setLastAction(`Швидкий свайп ${dirLabel}: +${bonus} очок`);
  };

  const handlePinch = () => {
    setScore((prev) => prev + 5);
    setStats((prev) => (prev.pinched ? prev : { ...prev, pinched: true }));
    setLastAction('Масштабування об’єкта: +5 бонусних очок');
  };

  const resetProgress = () => {
    setScore(0);
    setStats(INITIAL_STATS);
    setLastAction('Прогрес скинуто');
  };

  const tasks = [
    {
      id: '1',
      title: 'Зробити 10 кліків',
      detail: `${Math.min(stats.taps, 10)} / 10`,
      done: stats.taps >= 10,
    },
    {
      id: '2',
      title: 'Зробити подвійний клік 5 разів',
      detail: `${Math.min(stats.doubleTaps, 5)} / 5`,
      done: stats.doubleTaps >= 5,
    },
    {
      id: '3',
      title: 'Утримувати об’єкт 3 секунди',
      detail: stats.longPresses >= 1 ? '1 / 1' : '0 / 1',
      done: stats.longPresses >= 1,
    },
    {
      id: '4',
      title: 'Перетягнути об’єкт',
      detail: stats.panned ? 'Виконано' : 'Не виконано',
      done: stats.panned,
    },
    {
      id: '5',
      title: 'Зробити свайп вправо та свайп вліво',
      detail: `Вправо: ${stats.swipedRight ? 'так' : 'ні'}, вліво: ${stats.swipedLeft ? 'так' : 'ні'}`,
      done: stats.swipedRight && stats.swipedLeft,
    },
    {
      id: '6',
      title: 'Змінити розмір об’єкта (Pinch)',
      detail: stats.pinched ? 'Виконано' : 'Не виконано',
      done: stats.pinched,
    },
    {
      id: '7',
      title: 'Отримати 100 очок',
      detail: `${Math.min(score, 100)} / 100`,
      done: score >= 100,
    },
    {
      id: '8',
      title: 'Комбо: подвійний клік + перетягування + свайп вправо',
      detail:
        stats.doubleTaps >= 1 && stats.panned && stats.swipedRight
          ? 'Комбінацію виконано'
          : 'Виконайте всі 3 жести',
      done: stats.doubleTaps >= 1 && stats.panned && stats.swipedRight,
    },
  ];

  return (
    <GameContext.Provider
      value={{
        score,
        stats,
        tasks,
        lastAction,
        showHints,
        setShowHints,
        accentColor,
        setAccentColor,
        handleSingleTap,
        handleDoubleTap,
        handleLongPress,
        handlePan,
        handleFling,
        handlePinch,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
