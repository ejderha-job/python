# counter

Маленькое приложение на Express со счётчиком в памяти.

## Запуск

```bash
pnpm install
pnpm start
```

По умолчанию слушает `http://localhost:3001` (порт можно переопределить через `PORT`).
Для разработки с автоперезапуском: `pnpm dev`.

## Ручки

| Метод | Путь | Описание |
| --- | --- | --- |
| `GET` | `/counter` | Текущее значение счётчика |
| `POST` | `/counter/increment` | Увеличить счётчик на 1 |
| `POST` | `/counter/reset` | Сбросить счётчик в 0 |

Все ручки возвращают JSON вида `{ "value": <число> }`.

## Docker

```bash
docker build -t counter .
docker run --rm -p 3001:3001 counter
```

В общем compose-стеке сервис `counter` описан в `../docker-compose.base.yaml`,
а порт 3001 проброшен в `../docker-compose.dev.yaml`:

```bash
docker compose -f docker-compose.base.yaml -f docker-compose.dev.yaml up -d counter
```

После запуска доступен на `http://localhost:3001`
(другие контейнеры compose-сети — по адресу `http://counter:3001`).

## In-memory хранилище

Значение хранится в памяти процесса (`src/store.js`) и сбрасывается при перезапуске сервера.
Внешняя БД не требуется.
