# web — сайт BackSpace

React 19 + Vite + TypeScript. Контракт с API — `src/api/schema.d.ts`, сгенерирован из `api/openapi.json` (копия лежит в `src/api/openapi.json`).

## Локально

```bash
cp .env.example .env.local
npm ci
npm run dev        # http://localhost:5173, /api проксируется на :8000
```

## Проверки

```bash
npm run lint
npm run test
npm run build
```

## Типы API

После изменений в API:

```bash
cp ../api/openapi.json src/api/openapi.json
npm run gen:api
```

CI проверяет, что `src/api/schema.d.ts` соответствует `src/api/openapi.json`.

## Что здесь есть и что делают канды

Это **скелет**, а не готовый сайт. Уже есть: Vite + React + TS, роутер (`/`, `/join`, 404),
API-клиент (`src/api/client.ts` и типы), ErrorBoundary, Turnstile-хелпер, тесты, CI и деплой.

Пишут кандидаты: вёрстку, тексты, компоненты формы, состояния загрузки/ошибок, доступность.
Дизайн — только по `../brandbook/` (палитра, шрифты, логотип), свои цвета и «похожие»
логотипы запрещены. Контракт заявки — `src/api/schema.d.ts` (`POST /api/applications`).

## Ветки и PR

`main` защищён: PR + 1 approve + зелёный CI. Ветки `feat/<issue>-<slug>`.
