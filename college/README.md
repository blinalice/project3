# Cyber Store — итоговый проект «Проектный семинар»

Frontend выполнен на Vue 3 + TypeScript. В проекте есть роутинг, Pinia-хранилища, сервис для backend API, каталог, поиск, фильтрация, сортировка, корзина и избранное.

## Стек

- Vue 3
- TypeScript
- Vite
- Vue Router
- Pinia
- Axios
- CSS

## Структура

```text
src/
├── assets/              # изображения из Figma
├── components/
│   ├── layout/          # Header, Footer
│   ├── product/         # карточки, фильтры, пагинация, рейтинг
│   └── ui/              # UI-компоненты
├── data/                # fallback-товары, если backend не запущен
├── pages/               # страницы приложения
├── router/              # роутинг
├── services/            # API-сервис
├── stores/              # Pinia-хранилища
├── styles/              # глобальные стили
├── types/               # TypeScript-типы
└── utils/               # localStorage helper
```

## Страницы

- `/` — главная страница
- `/catalog` — каталог с фильтрами, поиском, сортировкой и пагинацией
- `/product/:id` — страница товара
- `/cart` — корзина
- `/favorites` — избранное

## Запуск frontend

```bash
npm install
npm run dev
```

Frontend откроется на адресе, который покажет Vite, обычно:

```text
http://localhost:5173
```

## Запуск backend

Используется backend из задания:

```bash
git clone https://github.com/Arsen4ik/apple-store-backend.git -b build
cd apple-store-backend
npm install
npm run serve
```

По умолчанию frontend ожидает backend по адресу:

```text
http://localhost:1452
```

Адрес можно поменять через `.env`:

```bash
cp .env.example .env
```

```text
VITE_API_URL=http://localhost:1452
```

## Что реализовано по требованиям

- Проект на Vue 3.
- Есть роутинг через Vue Router.
- Есть хранилища данных через Pinia.
- Есть сервис `services/api.ts` и `services/productsService.ts` для backend.
- Данные товаров берутся с backend `/api/products`.
- Если backend не запущен, используется локальный fallback-массив, чтобы проект можно было посмотреть сразу.
- Реализованы поиск товаров, фильтрация, сортировка, пагинация.
- Реализованы корзина и избранное с сохранением в `localStorage`.
- Компоненты, UI, stores, router и services лежат в отдельных папках.
- Верстка сделана по PDF/Figma-макету: главная, каталог, карточка товара, корзина, избранное.

## Сборка

```bash
npm run build
```
