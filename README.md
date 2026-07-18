# <span style="color: #4169E1;">Learn Platform</span>

![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![MUI](https://img.shields.io/badge/MUI-v9-007FFF)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.12-764ABC)
![React Router](https://img.shields.io/badge/React%20Router-v7-CA4245)
![Express](https://img.shields.io/badge/Express-4-000000)
![Jest](https://img.shields.io/badge/Jest-30-C21325)

A React + Vite training platform connecting students and trainers, with an Express backend for auth and account management.

## <span style="color: #2E8B57;">Overview</span>

This app lets students and trainers register, log in, and manage their accounts, while trainers can create and manage trainings. <br>
The backend is a lightweight Express API secured with JWT, storing data **in-memory** (no database).

## <span style="color: #2E8B57;">Features</span>

- **Authentication**: JWT-based login/logout with persisted session
- **Registration Flows**: Separate multi-step signup for students and trainers, with verification and confirmation steps
- **Account Management**: Edit profile, change password, delete account
- **Trainings**: List, view, and add trainings (trainer-side)
- **Protected Routes**: Account/trainings pages gated behind auth
- **Notifications**: Toast messages via `react-toastify`
- **Responsive UI**: Built with Material UI (MUI v9)
- **Testing**: Jest + React Testing Library with enforced coverage thresholds
- **Git Hooks**: Husky pre-push hook runs the test suite

## <span style="color: #2E8B57;">Technology Stack</span>

- **<span style="color: #4169E1;">React 19 + Vite</span>**
- **<span style="color: #4169E1;">Material UI (MUI v9)</span>**
- **<span style="color: #4169E1;">Redux Toolkit</span>**
- **<span style="color: #4169E1;">React Router DOM v7</span>**
- **<span style="color: #4169E1;">Express + JWT</span>**
- **<span style="color: #4169E1;">Jest + React Testing Library</span>**
- **<span style="color: #4169E1;">Husky</span>**

## <span style="color: #2E8B57;">API Endpoints</span>

### Base URL: `/api` (proxied to `http://localhost:4000` in dev)

| Method | Endpoint | Auth | Description |
|--------|----------|------|--------------|
| POST | `/api/users` | No | Register a new user |
| POST | `/api/login` | No | Log in, returns `{ token, user }` |
| PUT | `/api/users/:username/password` | JWT | Change password |
| PUT | `/api/users/:username` | JWT | Update profile fields |
| DELETE | `/api/users/:username` | JWT | Delete account |

> Data is stored in an in-memory `Map` and resets whenever the server restarts.

## <span style="color: #2E8B57;">Getting Started</span>

### 1. Install frontend dependencies
```bash
npm install
```
> Husky git hooks are installed automatically via the `prepare` script.

### 2. Install backend dependencies
```bash
cd server
npm install
```

### 3. Run the app
```bash
npm run server   # Express API on http://localhost:4000
npm run dev       # Vite dev server on http://localhost:3000
```
`/api/*` requests from the frontend are proxied to the backend automatically.

## <span style="color: #2E8B57;">Available Scripts</span>

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Serve the production build locally |
| `npm run server` | Start the Express backend on port 4000 |
| `npm run lint` | Run ESLint on the whole project |
| `npm run eslint:fix` | Auto-fix ESLint errors in `src/` |
| `npm test` | Run all Jest tests |
| `npm run test:coverage` | Run tests and generate a coverage report |

## <span style="color: #2E8B57;">Testing</span>

Tests are written with **Jest** and **React Testing Library**, living in `src/__tests__/` and mirroring `src/` (components, pages, services, store).

```bash
npm test
npm run test:coverage   # report at coverage/lcov-report/index.html
```

**Minimum coverage thresholds** (build fails if not met):

| Metric | Threshold |
|--------|-----------|
| Branches / Functions / Lines / Statements | 50% |

## <span style="color: #2E8B57;">Husky — Pre-push Hook</span>

A `pre-push` hook (`.husky/pre-push`) runs the full test suite before every `git push`, blocking pushes if any test fails. It's installed automatically via `npm install`.

## <span style="color: #2E8B57;">Development Notes</span>

- Backend uses **in-memory storage** — all registered users are lost on server restart
- JWT secret/expiry are hardcoded in `server/config.js` (dev-only; move to env vars for production)
- No `.env` file is currently used in this project
- CORS is pre-configured for `http://localhost:3000`
