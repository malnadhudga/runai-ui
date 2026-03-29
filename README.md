# RunAI UI

Frontend for [RunAI](https://github.com/malnadhudga/runai) — a React + Vite single-page application with Firebase Authentication and a dashboard for managing AI usage, points, and plans.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** — dev server and bundler
- **Firebase Authentication** — Google sign-in + email/password
- **Tailwind CSS** — utility-first styling
- **Axios** — HTTP client (auto-attaches Firebase ID token as Bearer header)
- **React Router v6** — client-side routing

## Project structure

```
src/
├── firebase.ts          # Firebase app initialisation
├── api.ts               # Axios instance + typed backend API calls
├── App.tsx              # Router + AuthProvider
├── main.tsx
├── index.css
├── contexts/
│   └── AuthContext.tsx  # Firebase auth state synced with backend user profile
├── components/
│   └── ProtectedRoute.tsx
└── pages/
    ├── LoginPage.tsx    # Google + email/password sign-in / sign-up
    └── DashboardPage.tsx
```

## Getting started

### 1. Prerequisites

- Node.js 18+
- A Firebase project with Authentication enabled (Google + Email/Password providers)
- The [backend-runai](https://github.com/malnadhudga/backend-runai) service running

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in `.env`:

| Variable | Where to find it |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase Console → Project Settings → Your apps |
| `VITE_FIREBASE_AUTH_DOMAIN` | same |
| `VITE_FIREBASE_PROJECT_ID` | same |
| `VITE_FIREBASE_APP_ID` | same |
| `VITE_API_BASE_URL` | URL of your backend-runai instance (default: `http://localhost:8080`) |

### 3. Install and run

```bash
npm install
npm run dev        # → http://localhost:3000
```

### 4. Build for production

```bash
npm run build      # output in dist/
npm run preview    # preview the production build locally
```

## Auth flow

1. User signs in via Firebase (Google popup or email/password)
2. `AuthContext` fires on auth state change → calls `POST /auth/login` with the Firebase ID token
3. Backend verifies token, upserts the user in MySQL, and returns the user profile
4. `userProfile` (points, plan status, etc.) is available app-wide via `useAuth()`
5. All subsequent API calls automatically carry `Authorization: Bearer <firebase_id_token>`

## Branch strategy

| Branch | Purpose |
|---|---|
| `main` | Stable releases |
| `development` | Integration branch — PRs merge here first |
| `feature/*` | Feature branches off `development` |
