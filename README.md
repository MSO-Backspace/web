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

## Роуты

`/` — отряд, `/candidates` — кандидатам, `/contacts` — контакты, `/join` — заявка, `*` — 404.

## Ветки и PR

`main` защищён: PR + 1 approve + зелёный CI. Ветки `feat/<issue>-<slug>`.
