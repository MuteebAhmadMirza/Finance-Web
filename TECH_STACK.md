# In-Depth Tech Stack Guide

You already know React/Next.js, so this document connects that knowledge to exactly what we used here, where the files live, and how Node.js powers the backend.

---

## 1. System Overview

| Layer    | Tech                           | Location                    | What it does                                               |
| -------- | ------------------------------ | --------------------------- | ---------------------------------------------------------- |
| Frontend | React 19 + TypeScript + Vite   | `client/`                   | Renders dashboards, login screen, protected pages.         |
| Backend  | Node.js + Express + TypeScript | `server/`                   | Exposes REST APIs for expenses, income, goals, and auth.   |
| Data     | JSON file                      | `server/src/data/data.json` | Acts like a lightweight database seeded with example data. |

> **Yes, we use Node.js.** The entire `server/` folder is a Node/Express project, compiled from TypeScript to JS via `tsc`. Every API call from the React app hits those Node routes.

---

## 2. Frontend Deep Dive (`client/`)

### 2.1 Framework & Build

- **Vite** (`vite.config.ts`) provides lightning-fast HMR and production builds (`npm run dev`, `npm run build`).
- **TypeScript** is enforced via `tsconfig.app.json`, so components/interfaces are strongly typed.

### 2.2 Routing & Layout

- **React Router v7** (`src/App.tsx`) defines routes:
  - `/login` – public page.
  - All other pages wrapped in `<ProtectedRoute />` to enforce auth.
- **Layout** (`components/Layout.tsx`) renders the sidebar + the current page using `<Outlet />`.

### 2.3 Context & State

- `ThemeContext` (`context/ThemeContext.tsx`): toggles dark/light themes by setting `data-theme` on `<html>`.
- `AuthContext` (`context/AuthContext.tsx`):
  - Stores `user` + `token` in React state and localStorage.
  - Adds `Authorization: Bearer <token>` to axios defaults so every request goes through the Node API with the JWT.

### 2.4 API Client

- All HTTP calls live in `src/services/api.ts`.
  - Example: `getIncomes()` calls `GET /api/incomes`.
  - `loginRequest()` hits `POST /api/auth/login`.
  - If the JWT expires or is missing, the backend returns 401 and the frontend redirects back to `/login`.

### 2.5 UI & Styling

- Plain CSS files scoped per component/page (e.g., `pages/Login.css`, `components/Sidebar.css`).
- **Icons**: `lucide-react`. We use `IndianRupee` for the income nav, `LogOut` for logout, etc.
- **Charts**: `recharts` on the dashboard page.
- **Modern touches**: glassmorphism panels, gradient buttons, and the login page’s hero background.

### 2.6 Auth UX recap

1. User enters `muteeb@example.com / Muteeb111`.
2. `AuthContext.login` calls backend → gets `token` + `user`.
3. Token saved to localStorage; axios header updated.
4. `ProtectedRoute` sees the token and allows access to `/`, `/income`, `/goals`, etc.

---

## 3. Backend Deep Dive (`server/`)

### 3.1 Node.js + Express

- Entry point: `src/index.ts`
  - Loads env vars (`dotenv`), enables CORS + JSON body parsing.
  - Mounts routers:
    - `/api/auth` – login.
    - `/api/expenses`, `/api/incomes`, `/api/goals`, `/api/budgets` – all protected by `authenticate` middleware.
- Compiled via TypeScript (`tsconfig.json`) into `dist/` when you run `npm run build`.

### 3.2 Auth Flow (Node side)

- Controller: `src/controllers/authController.ts`.
- Steps:
  1. Look up the user in the JSON store.
  2. Compare password with `bcryptjs`.
  3. On success, sign a JWT with `jsonwebtoken` (`JWT_SECRET` env or default).
  4. Return `{ token, user }` to the frontend.
- Middleware: `src/middleware/authMiddleware.ts` decodes the JWT for every protected route, attaches `req.user`, or rejects with 401 if invalid.

### 3.3 CRUD Controllers

- Files under `src/controllers/*Controller.ts`:
  - `incomeController.ts` → `getIncomes`, `addIncome`, `updateIncome`, `deleteIncome`.
  - Similar structure for budgets, expenses, goals.
  - Each function loads the data store, mutates it, and persists it.

### 3.4 Data Store (JSON)

- `src/data/data.json` contains expenses, incomes, budgets, goals, and the single user.
- `src/data/store.ts` exposes two helpers:
  - `getStore()` → reads and sanitizes the JSON into a `DataStore` object (ensures arrays exist, fills missing fields like `category`).
  - `saveStore()` → writes changes back to JSON.
- This mimics a mini-database without requiring Postgres/Mongo while you prototype.

### 3.5 Why Node.js Matters Here

- Handles all secure data operations (React never touches the JSON file directly).
- Generates JWTs so the frontend can remain stateless.
- Applies business logic (e.g., confirm income exists before updating).
- Since it’s TypeScript, you get full types across controllers, middleware, and data models.

---

## 4. Request Lifecycle Example

**Scenario:** Viewing the Income page.

1. React component (`pages/Income.tsx`) runs `useEffect` → `getIncomes()`.
2. Axios sends `GET http://localhost:5000/api/incomes` with `Authorization: Bearer <token>`.
3. Express route (`routes/incomeRoutes.ts`) receives the request.
4. `authenticate` middleware validates the token.
5. `incomeController.getIncomes` loads `store.incomes` from JSON and returns them.
6. React receives the data, formats PKR values, and renders the table.

Same pattern applies to add/delete income or manage goals/budgets.

---

## 5. Running & Building

```bash
# Backend
cd server
npm install
npm run dev        # starts Node server on http://localhost:5000
npm run build      # type-check + emit to dist/

# Frontend
cd client
npm install
npm run dev        # Vite dev server at http://localhost:5173
npm run build      # type-check + bundle assets
```

> The Vite build warns about Node 20.18 vs 20.19+, but it still works. Upgrade Node when convenient.

---

## 6. File Map Cheat Sheet

| Area            | Path                                       | Notes                                          |
| --------------- | ------------------------------------------ | ---------------------------------------------- |
| Routing         | `client/src/App.tsx`                       | Defines `/login` and protected routes.         |
| Auth Context    | `client/src/context/AuthContext.tsx`       | Manages JWT + axios auth header.               |
| Login UI        | `client/src/pages/Login.tsx`               | Modern hero layout + show/hide password logic. |
| Sidebar         | `client/src/components/Sidebar.tsx/.css`   | Displays user info, nav links, logout button.  |
| API definitions | `client/src/services/api.ts`               | Centralized axios calls.                       |
| Server entry    | `server/src/index.ts`                      | Express app wiring, middleware, routes.        |
| Auth controller | `server/src/controllers/authController.ts` | Node handler that issues JWTs.                 |
| Auth middleware | `server/src/middleware/authMiddleware.ts`  | Verifies JWT on each request.                  |
| Data helpers    | `server/src/data/store.ts`                 | Reads/writes the JSON database safely.         |

---

## 7. Next Steps for Learning

1. **Trace a route**: put console logs in `incomeController` to see how Node processes requests.
2. **Add a new API**: e.g., “investments” – create controller + route, register it in `index.ts`, then call it from React.
3. **Swap JSON for a DB**: replace `store.ts` with Prisma + SQLite/Postgres once you’re comfortable.

This setup mirrors what you’d do in a more complex Next.js app, except the backend is decoupled into its own Node service. Mastering these files will make you confident building full-stack apps where React talks to an Express API with JWT auth. Enjoy exploring!
