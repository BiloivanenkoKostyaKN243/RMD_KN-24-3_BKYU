# Лабораторна робота №7

**Тема:** Хмарна інфраструктура мобільних застосунків: Supabase та Postgres.  
**Виконав:** Білоіваненко Костянтин Юрійович, група КН-24-3  
**Email:** kn243_bkyu@student.ztu.edu.ua

## Опис проєкту

Прототип інтернет-магазину **ZTU Store** на базі React Native (Expo Router) та **Supabase (PostgreSQL + Auth + RLS)**:
- **Один клієнт Supabase (`src/lib/supabase.ts`)**: `createClient()` зі збереженням сесії через `expo-sqlite/localStorage/install` (`storage: localStorage`) та керуванням оновленням токена через `AppState` (`startAutoRefresh()` / `stopAutoRefresh()`).
- **Авторизація (`src/context/AuthContext.jsx`)**: реєстрація з ім'ям (`signUp` + `options.data.username`), вхід (`signInWithPassword`), вихід (`signOut`), відстеження сесії через `onAuthStateChange()`, захист екранів магазину через `Stack.Protected` з пропсом `guard`.
- **База даних (`supabase/schema.sql`, `supabase/seed.sql`)**: таблиці `profiles` (з тригером автоматичного створення при реєстрації), `products` (24 товари у 5 категоріях) та `orders` (`items jsonb`, `total`, `phone`, `address`, `status`).
- **Політики доступу RLS (`supabase/policies.sql`)**: увімкнений Row Level Security для всіх таблиць, явна видача прав ролі `authenticated` через `grant`, каталог доступний лише на читання, а замовлення і профіль — лише власнику `(select auth.uid()) = user_id` / `id`.
- **Каталог (`src/app/(shop)/index.jsx`)**: 2-колонковий `FlatList`, пошук (`ilike`), категорії (`in`), діапазон цін (`gte`, `lte`), «Лише в наявності» (`eq`), сортування (`order`), пагінація по 10 товарів (`range` + `onEndReached`).
- **Товар (`src/app/product/[id].jsx`)**: завантаження одного запису через `single()`, вибір кількості, додавання в кошик.
- **Кошик і замовлення (`src/context/CartContext.jsx`, `cart.jsx`, `orders.jsx`)**: кошик зберігається в JavaScript-стані (`useState`), оформлення замовлення через `insert()` у `orders`, історія власних замовлень (`select`, `order`).
- **Профіль (`src/app/(shop)/profile.jsx`)**: завантаження (`single()`), оновлення імені й телефону (`update()`), зміна пароля (`updateUser({ password })`).

## Інструкція із запуску

1. У Supabase SQL Editor виконайте по черзі скрипти:
   - `supabase/schema.sql`
   - `supabase/policies.sql`
   - `supabase/seed.sql`
2. У розділі *Authentication → Sign In / Providers* вимкніть *Confirm email* (для миттєвого входу після реєстрації).
3. Створіть файл `.env.local` у папці `lab7` (файл не додається до репозиторію):
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
   ```
4. Встановіть залежності та запустіть застосунок:
   ```bash
   cd lab7
   npm install
   npx expo start --android
   ```

## Перевірка ізоляції даних через RLS

У таблиці `orders` було створено замовлення №1 для іншого користувача (`olena.lab7@ztu.edu.ua`). При вході під обліковим записом `kostya.lab7@ztu.edu.ua` запит `supabase.from('orders').select('*')` повернув порожній масив `[]` (чуже замовлення не повернулось). Після оформлення власного замовлення №2 запит повернув виключно запис поточного користувача:

```text
Kostya orders before own order (Olena has 1 in DB): []
Kostya insert: [{"id":2}]
Kostya orders after: [{"id":2,"user_id":"38f24468-6ca1-4313-8fe6-7d298d322c7f","total":1300}]
```

## Скріншоти

### Екран входу
![Екран входу](./screenshots/login.png)

### Каталог товарів
![Каталог товарів](./screenshots/catalog.png)

### Екран товару
![Екран товару](./screenshots/product.png)

### Історія замовлень (RLS — лише власні)
![Замовлення](./screenshots/orders.png)

### Профіль користувача
![Профіль](./screenshots/profile.png)

## Висновки та відповіді на контрольні запитання

У межах лабораторної роботи реалізовано мобільний інтернет-магазин із хмарним бекендом на Supabase (PostgreSQL), налаштовано тригери, індекси, політики Row Level Security, фільтрацію, пагінацію та роботу із замовленнями.

1. **Чим відрізняються `publishable key` і `secret key` у Supabase? Чому безпеку даних забезпечують політики RLS, а не перевірки в коді застосунку?**  
   `publishable key` призначений для клієнтських застосунків (мобільних і веб) — він ідентифікує проєкт і працює строго в межах прав ролей `anon` / `authenticated` та політик RLS. `secret key` (service role) має повні адміністративні права й обходить RLS, тому його категорично заборонено використовувати в клієнтському коді (тільки на захищеному сервері). Перевірок у коді застосунку недостатньо, бо клієнтський код і `publishable key` доступні користувачу — будь-хто може надіслати прямий REST-запит до API. Лише політики RLS на рівні бази даних Postgres гарантують ізоляцію рядків.

2. **У чому відмінність між умовами `using` і `with check` у політиці RLS? Які з них потрібні для `SELECT`, `INSERT`, `UPDATE` і `DELETE`?**  
   - `USING` фільтрує вже існуючі рядки в таблиці, до яких користувач намагається отримати доступ.  
   - `WITH CHECK` перевіряє нові або змінені дані перед записом у таблицю (якщо умова хибна — операція відхиляється).  
   - `SELECT` — потрібен `USING`.  
   - `INSERT` — потрібен `WITH CHECK`.  
   - `UPDATE` — потрібні обидва: `USING` (які рядки можна змінювати) і `WITH CHECK` (яким вимогам має відповідати оновлений рядок, щоб не підмінити `user_id`).  
   - `DELETE` — потрібен `USING`.

3. **Чому склад замовлення зберігається копією в `items jsonb`, а не посиланнями на рядки `products`? Що змінилося б в історії замовлень після зміни ціни товару?**  
   Замовлення має фіксувати стан покупки саме на момент оформлення (назву та ціну товару, за якою покупець реально сплатив). Якщо зберігати лише посилання (`foreign key`) на таблицю `products`, то при подальшій зміні ціни, назви або видаленні товару з каталогу історія старих замовлень спотворилася б і показувала б нові ціни замість фактичних. Збереження копії у `items jsonb` гарантує незмінність фінансової історії замовлення.
