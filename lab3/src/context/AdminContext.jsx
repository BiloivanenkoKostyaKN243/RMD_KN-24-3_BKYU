import React, { createContext, useContext, useState } from 'react';
import {
  generateInitialNews,
  generateInitialUsers,
  generateInitialLogs,
} from '../data/initialData';

const AdminContext = createContext(null);

function formatNow() {
  const now = new Date();
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = now.getFullYear();
  const h = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${d}.${m}.${y} ${h}:${min}`;
}

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [admin, setAdmin] = useState({
    name: 'Білоіваненко Костянтин',
    email: 'kn243_bkyu@student.ztu.edu.ua',
  });
  const [news, setNews] = useState(() => generateInitialNews());
  const [users, setUsers] = useState(() => generateInitialUsers());
  const [logs, setLogs] = useState(() => generateInitialLogs());

  const [newsFilter, setNewsFilter] = useState({
    category: 'Усі',
    status: 'Усі',
  });
  const [usersFilter, setUsersFilter] = useState({
    status: 'Усі',
    role: 'Усі',
  });

  const appendLog = (action, details) => {
    const entry = {
      id: String(Date.now()) + '-' + Math.floor(Math.random() * 1000),
      action,
      details,
      timestamp: formatNow(),
    };
    setLogs((prev) => [entry, ...prev]);
  };

  const login = (email) => {
    const cleanEmail = email || 'kn243_bkyu@student.ztu.edu.ua';
    setAdmin({
      name: 'Білоіваненко Костянтин',
      email: cleanEmail,
    });
    setIsAuthenticated(true);
    appendLog('Вхід у систему', `Адміністратор ${cleanEmail} увійшов у систему`);
  };

  const logout = () => {
    appendLog('Вихід із системи', `Адміністратор ${admin.email} вийшов із системи`);
    setIsAuthenticated(false);
  };

  const addNews = (item) => {
    const newItem = {
      id: String(Date.now()),
      title: item.title,
      category: item.category,
      status: item.status,
      imageUrl: item.imageUrl || `https://picsum.photos/seed/${Date.now()}/500/300`,
      text: item.text,
      createdAt: formatNow().split(' ')[0],
    };
    setNews((prev) => [newItem, ...prev]);
    appendLog('Створення новини', `Створено новину «${newItem.title}»`);
  };

  const updateNews = (id, updated) => {
    setNews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    appendLog('Редагування новини', `Оновлено новину «${updated.title}» (ID: ${id})`);
  };

  const deleteNews = (id) => {
    const target = news.find((item) => item.id === id);
    setNews((prev) => prev.filter((item) => item.id !== id));
    appendLog(
      'Видалення новини',
      `Видалено новину «${target ? target.title : id}»`
    );
  };

  const toggleUserStatus = (id) => {
    let targetName = '';
    let nextStatus = '';
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        targetName = u.name;
        nextStatus = u.status === 'Активний' ? 'Заблокований' : 'Активний';
        return { ...u, status: nextStatus };
      })
    );
    if (targetName) {
      appendLog(
        'Зміна статусу користувача',
        `${targetName}: статус змінено на «${nextStatus}»`
      );
    }
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        admin,
        news,
        users,
        logs,
        newsFilter,
        setNewsFilter,
        usersFilter,
        setUsersFilter,
        login,
        logout,
        addNews,
        updateNews,
        deleteNews,
        toggleUserStatus,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
