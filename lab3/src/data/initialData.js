export const NEWS_CATEGORIES = ['Освіта', 'Технології', 'Наука', 'Події', 'Спорт'];
export const NEWS_STATUSES = ['Опубліковано', 'Чернетка', 'На перевірці'];
export const USER_ROLES = ['Редактор', 'Автор', 'Модератор', 'Читач'];
export const USER_STATUSES = ['Активний', 'Заблокований'];

const NEWS_TITLES = [
  'Оновлення освітнього порталу університету',
  'Результати студентського хакатону ФІКТ',
  'Нова програма міжнародного обміну для студентів',
  'Відкрита лекція з React Native та Expo Router',
  'Запуск лабораторії хмарних технологій',
  'Анонс щорічної науково-практичної конференції',
];

const FIRST_NAMES = ['Олександр', 'Марія', 'Дмитро', 'Анна', 'Іван', 'Олена', 'Максим', 'Софія'];
const LAST_NAMES = ['Коваленко', 'Шевченко', 'Бондаренко', 'Ткаченко', 'Кравченко', 'Мельник', 'Мороз', 'Поліщук'];

const LOG_ACTIONS = [
  'Вхід у систему',
  'Створення новини',
  'Редагування новини',
  'Зміна статусу користувача',
  'Видалення новини',
  'Вихід із системи',
];

export function generateInitialNews() {
  return Array.from({ length: 60 }, (_, index) => {
    const id = String(index + 1);
    const day = String((index % 28) + 1).padStart(2, '0');
    const month = String((index % 12) + 1).padStart(2, '0');
    return {
      id,
      title: `${NEWS_TITLES[index % NEWS_TITLES.length]} #${id}`,
      category: NEWS_CATEGORIES[index % NEWS_CATEGORIES.length],
      status: NEWS_STATUSES[index % NEWS_STATUSES.length],
      imageUrl: `https://picsum.photos/seed/lab3-news-${id}/500/300`,
      text: `Повний текст публікації №${id}. Матеріал підготовлено редакцією порталу новин Житомирської політехніки для інформування студентів та співробітників.`,
      createdAt: `${day}.${month}.2026`,
    };
  });
}

export function generateInitialUsers() {
  return Array.from({ length: 55 }, (_, index) => {
    const id = String(index + 1);
    const first = FIRST_NAMES[index % FIRST_NAMES.length];
    const last = LAST_NAMES[index % LAST_NAMES.length];
    return {
      id,
      name: `${first} ${last}`,
      email: `user${id}@ztu.edu.ua`,
      role: USER_ROLES[index % USER_ROLES.length],
      status: index % 5 === 0 ? 'Заблокований' : 'Активний',
    };
  });
}

export function generateInitialLogs() {
  return Array.from({ length: 50 }, (_, index) => {
    const id = String(50 - index);
    const action = LOG_ACTIONS[index % LOG_ACTIONS.length];
    const hour = String((9 + (index % 12))).padStart(2, '0');
    const minute = String((index * 7) % 60).padStart(2, '0');
    return {
      id: `init-${id}`,
      action,
      details: `Системна подія №${id}: ${action}`,
      timestamp: `18.12.2026 ${hour}:${minute}`,
    };
  });
}
