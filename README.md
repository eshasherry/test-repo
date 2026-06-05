# Login App

A React login page with frontend email/password authentication.

## Features

- Email & password login form
- Real-time inline field validation
  - Email format check
  - Password strength rules (min 8 chars, uppercase, lowercase, digit, special char)
- Show/hide password toggle
- Form-level error message for invalid credentials
- Accessible markup (`aria-*`, `role="alert"`, `htmlFor`/`id` pairing)
- Post-login dashboard with sign-out

## Demo credentials

| Email | Password |
|---|---|
| `user@example.com` | `Password1!` |
| `admin@example.com` | `Admin@2024` |

## Getting started

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm test         # run unit tests
npm run build    # production build
```

## Project structure

```
src/
├── components/
│   ├── LoginPage.jsx   # Login form UI
│   ├── LoginPage.css
│   ├── Dashboard.jsx   # Post-login screen
│   └── Dashboard.css
├── utils/
│   └── auth.js         # Validation helpers + mock authenticate()
├── __tests__/
│   ├── auth.test.js
│   └── LoginPage.test.jsx
├── App.jsx
├── main.jsx
└── index.css
```
