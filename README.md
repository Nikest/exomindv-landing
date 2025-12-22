# Exomindv Landing

Next.js проект с Tailwind CSS и Docker.

## Требования

- Node.js 20+
- Docker и Docker Compose (для запуска в контейнере)

## Установка зависимостей

```bash
npm install
```

## Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Сборка для продакшена

```bash
npm run build
npm start
```

## Запуск с Docker

### Сборка и запуск

```bash
docker-compose up --build
```

Приложение будет доступно на [http://localhost:3002](http://localhost:3002)

### Остановка

```bash
docker-compose down
```

## Структура проекта

```
.
├── app/
│   ├── layout.js       # Root layout
│   ├── page.js         # Home page
│   └── globals.css     # Global styles with Tailwind
├── public/             # Static files
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose configuration
└── tailwind.config.js  # Tailwind CSS configuration
```
