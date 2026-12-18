# Лабораторна робота №6

**Тема:** Хмарна інфраструктура мобільних застосунків: Firebase та Firestore.  
**Виконав:** Білоіваненко Костянтин Юрійович, група КН-24-3  
**Email:** kn243_bkyu@student.ztu.edu.ua

## Опис проєкту

Мобільний застосунок з авторизацією та профілем користувача на основі **Firebase Authentication** і **Cloud Firestore**:
- **Авторизація (`src/context/AuthContext.jsx`)**: реєстрація (`createUserWithEmailAndPassword`), вхід (`signInWithEmailAndPassword`), вихід (`signOut`), відновлення пароля через лист на email (`sendPasswordResetEmail`), відстеження сесії через `onAuthStateChanged` та збереження сесії між запусками через `AsyncStorage` (`getReactNativePersistence`).
- **Захищена навігація**: групи маршрутів `(auth)` та `(app)` з автоматичним перенаправленням через `<Redirect>` у `_layout.jsx`.
- **Профіль у Cloud Firestore (`src/app/(app)/profile.jsx`)**: зберігання та оновлення полів `name`, `age`, `city` у колекції `users` у документі з ID, що дорівнює `user.uid`.
- **Видалення облікового запису**: підтвердження через `Alert.alert()`, повторна автентифікація з введенням пароля (`reauthenticateWithCredential`), видалення документа в `users/{uid}` (`deleteDoc`) та видалення акаунта (`deleteUser`).
- **Захист доступу (`firestore.rules`)**: правила безпеки Cloud Firestore дозволяють користувачу читати та змінювати лише власний документ `users/{uid}`.

## Інструкція із запуску

1. Створіть файл `.env.local` у папці `lab6` зі змінними вашого проєкту Firebase:
   ```env
   EXPO_PUBLIC_FIREBASE_API_KEY=...
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   EXPO_PUBLIC_FIREBASE_APP_ID=...
   ```
2. Запустіть проєкт:
   ```bash
   cd lab6
   npm install
   npx expo start --android
   ```

## Скріншоти

### Екран входу
![Екран входу](./screenshots/login.png)

### Екран реєстрації
![Реєстрація](./screenshots/register.png)

### Профіль користувача (Cloud Firestore)
![Профіль](./screenshots/profile.png)

## Висновки та відповіді на контрольні запитання

У межах роботи було підключено хмарну платформу Firebase до React Native (Expo) застосунку, реалізовано повний цикл роботи з обліковим записом (реєстрація, вхід, скидання пароля, повторна автентифікація та видалення акаунта) і збереження даних у Cloud Firestore із захистом через Security Rules.

1. **Якими методами Firebase Authentication реєструють користувача, виконують вхід, вихід і скидання пароля? Як застосунок дізнається про зміну стану авторизації (`onAuthStateChanged`)?**  
   - Реєстрація: `createUserWithEmailAndPassword(auth, email, password)`.  
   - Вхід: `signInWithEmailAndPassword(auth, email, password)`.  
   - Вихід: `signOut(auth)`.  
   - Скидання пароля: `sendPasswordResetEmail(auth, email)`.  
   - Відстеження стану: `onAuthStateChanged(auth, callback)` підписує застосунок на події зміни авторизації (вхід, вихід, відновлення збереженої сесії з `AsyncStorage`) і щоразу передає в callback об'єкт поточного користувача або `null`.

2. **Як у Cloud Firestore організовано дані (колекції, документи, поля) і якими методами створюють, читають, оновлюють та видаляють документ (`setDoc`, `getDoc`, `updateDoc`, `deleteDoc`)?**  
   Cloud Firestore — це документно-орієнтована NoSQL база даних. Дані організовані в **колекції** (наприклад, `users`), які містять **документи** з унікальними ідентифікаторами (`uid`), а кожен документ зберігає набір **полів** у форматі «ключ — значення» (`name`, `age`, `city`).  
   - `setDoc(ref, data)` — створює або повністю перезаписує документ за посиланням `ref`.  
   - `getDoc(ref)` — зчитує знімок (`DocumentSnapshot`) одного документа.  
   - `updateDoc(ref, partialData)` — частково оновлює окремі поля вже існуючого документа.  
   - `deleteDoc(ref)` — видаляє документ із колекції.

3. **Як написати правило Firestore Security Rules, щоб користувач міг читати й змінювати лише свій документ `users/{uid}`? Чому перевірки лише в клієнтському коді недостатньо?**  
   Правило має вигляд:
   ```
   match /users/{uid} {
     allow read, write: if request.auth != null && request.auth.uid == uid;
   }
   ```
   Перевірки лише в клієнтському коді недостатньо, оскільки API-ключ і `projectId` Firebase є публічними в мобільному додатку: зловмисник може виконати прямий HTTP/SDK-запит до Firestore API в обхід інтерфейсу застосунку. Серверні правила Security Rules виконуються безпосередньо на стороні Firebase і гарантують захист даних для будь-якого запиту.
