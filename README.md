# Тестове

Використовував React, TS на фронт і Express.js, TS на бек з PostgreSQL and Prisma

## Як запустити

### 1) Backend

Створіть базу даних PostgreSQL та скопіюйте `.env.example` до `.env` у `backend/` разом із вашим рядком підключення та встановіть залежності, згенеруйте клієнт Prisma та запустіть міграції:

npm install
npx prisma generate
npx prisma migrate dev --name init

І запустіть сервер API:

npm run dev

Він буде запущений на `http://localhost:3001`.

### 2) Frontend

Встановіть залежності та запустіть інтерфейс користувача:

npm install
npm run dev

Фронтенд API на `http://localhost:3001`. Щоб змінити його, встановіть `VITE_API_URL` у файлі `.env` всередині `frontend/`.

## API

- `GET /entries` — записи списку
- `POST /entries` — створити запис

## Валідація

- Усі поля обов'язкові для заповнення
- Години мають бути додатними
- Максимум 24 години на дату