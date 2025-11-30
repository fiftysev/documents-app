## Documents app

Стек:

- Vue3
- TypeScript
- Pinia
- SCSS

Реализованы ключевые фичи, проект упакован в docker, `Dockerfile` - прод версия, билдит проект и раздает статику черезе nginx, `Dockerfile.dev` - проект запускается в Vite HMR режиме.

Для запуска:

```bash
npm i
npm run dev
```
или
```bash
docker compose --profile prod up -d
```
или
```bash
docker compose --profile dev up -d
```
