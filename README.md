# Learn App

A React learning project built with Vite for the Task#1 of React Specialization

## Stack

- React 19 + Vite
- Material UI (MUI v9)
- Redux Toolkit
- React Router DOM v7
- Express (backend API)
- Jest + React Testing Library

---

## Getting started

### 1. Install frontend dependencies

```bash
npm install
```

> Husky git hooks are installed automatically as part of `npm install` via the `prepare` script.

### 2. Install server dependencies

The backend has its own `package.json` and must be installed separately:

```bash
cd server
npm install
```

---

## Running the app

### Start the backend server

```bash
npm run server
```

The Express server starts on **http://localhost:4000**. It exposes a REST API under `/api` and accepts requests from the Vite dev server (CORS is pre-configured for `http://localhost:3000`).

> Data is stored in-memory — it resets every time the server restarts (no database).

### Start the frontend (dev mode)

In a separate terminal, from the project root:

```bash
npm run dev
```

The React app opens automatically at **http://localhost:3000**. All `/api/*` requests are proxied to the backend at port 4000 via the Vite dev proxy.

---

## Available scripts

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

---

## Tests

Tests are written with **Jest** and **React Testing Library**.

```bash
npm test
```

Test files live in `src/__tests__/` and mirror the structure of `src/`:

```
src/__tests__/
├── App.test.jsx
├── components/   # one test file per component
├── pages/        # one test file per page
├── services/
└── store/        # tests for each Redux slice
```

### Coverage

```bash
npm run test:coverage
```

The coverage report is written to the `coverage/` directory. An HTML version can be opened at `coverage/lcov-report/index.html`.

Coverage is collected from all files in `src/**/*.{js,jsx}`, excluding `src/main.jsx` and mock files.

The following **minimum thresholds** are enforced — the command exits with an error if any are not met:

| Metric | Threshold |
|--------|-----------|
| Branches | 50% |
| Functions | 50% |
| Lines | 50% |
| Statements | 50% |

---

## Husky — pre-push hook

[Husky](https://typicode.github.io/husky/) is configured with a `pre-push` hook that automatically runs the full test suite before every `git push`:

```
.husky/pre-push  →  npm test
```

If any test fails, the push is **blocked** until the tests are fixed. This prevents broken code from being pushed to the repository.

The hook is installed automatically when you run `npm install` (via the `prepare` script in `package.json`).
