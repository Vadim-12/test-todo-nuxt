# Notes App

SPA-приложение для управления заметками и задачами.

## Стек

- Nuxt 4
- Vue 3 (Composition API)
- Pinia
- SCSS
- Vitest
- Docker

---

## Функционал

- Создание и удаление заметок
- Редактирование заголовка
- Добавление / удаление / выполнение задач
- Undo / Redo (Ctrl/Cmd + Z, Shift + Ctrl/Cmd + Z)
- Подтверждение удаления (ConfirmDialog)
- Сохранение состояния в localStorage

---

## Архитектура

- `stores/notes.store.ts` — бизнес-логика и undo/redo
- `components/` — UI-компоненты
- `composables/` — вспомогательные функции (hotkeys, localStorage sync)
- `tests/` — unit-тесты

Undo/Redo реализовано через стеки `history` и `future`.

---

## Локальный запуск

```bash
bun install
bun run dev
```

Приложение будет доступно по адресу:
http://localhost:3000

---

## Тесты

```bash
bun run test
```

---

## Docker

- запуск

```bash
docker-compose up --build
```

Приложение будет доступно по адресу:
http://localhost:3000

- остановка

```bash
docker-compose down
```
