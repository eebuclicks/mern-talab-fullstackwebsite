# Talab ☕

Ek chai, ek sutta, aur thodi baatein — a chai-tapri side project.

## Stack

| Layer    | Tech                                                                 |
| -------- | -------------------------------------------------------------------- |
| Frontend | React 19, Vite, TypeScript, Tailwind v4, Motion, Lenis, TanStack Query, Zustand, React Router |
| Backend  | Node, Express 5, TypeScript, Mongoose, Zod                           |
| Database | MongoDB (local or Atlas free tier)                                   |

## Structure

```
client/                 React app (Vite, port 5173)
  src/
    components/         Navbar, SmoothScroll (Lenis), PageTransition (Motion)
    hooks/              TanStack Query hooks (useMenu)
    lib/                api() fetch wrapper, cn() class helper
    pages/              Home, Menu, NotFound
    store/              Zustand stores (cart, persisted to localStorage)
    router.tsx          Routes
server/                 Express API (port 5001)
  src/
    config/             env (Zod-validated), db connection
    middleware/         validate(zodSchema), error + 404 handlers
    models/             Mongoose models
    routes/             /api/menu CRUD
    seed.ts             Sample menu data
```

## Getting started

```bash
npm run install:all
cp server/.env.example server/.env   # then set MONGODB_URI
npm run seed                          # load sample menu
npm run dev                           # API + web together
```

Open http://localhost:5173. In dev, Vite proxies `/api/*` to the Express server.

## API

- `GET    /api/health`
- `GET    /api/menu`
- `GET    /api/menu/:id`
- `POST   /api/menu`
- `PATCH  /api/menu/:id`
- `DELETE /api/menu/:id`

## Deploy

- **client** → Vercel (set `VITE_API_URL` to your API's `/api` URL)
- **server** → Render / Railway (`npm run build`, `npm start`; set `MONGODB_URI`, `CLIENT_ORIGIN`)
- **db** → MongoDB Atlas
