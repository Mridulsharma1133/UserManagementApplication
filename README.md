# User Management CRUD Application

A production-ready **React** user management dashboard with full CRUD operations, built with **Vite**. The app consumes the [JSONPlaceholder](https://jsonplaceholder.typicode.com) REST API and provides a clean, responsive interface for managing user records.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

- **Full CRUD** — Create, read, update, and delete users
- **Responsive design** — Table view on desktop, card view on mobile (320px+)
- **Client-side search** — Filter users by name or email without extra API calls
- **Sort by name** — Toggle ascending/descending alphabetical order
- **Form validation** — React Hook Form with required field and email checks
- **Loading states** — Spinner and skeleton placeholders during API requests
- **Error handling** — Error component with retry button and toast notifications
- **Confirmation modal** — Delete actions require user confirmation
- **Toast notifications** — Success and error feedback via React Toastify
- **404 page** — Custom not-found page for unknown routes
- **Modern UI** — Dashboard layout with navbar, cards, hover effects, and smooth transitions

---

## Tech Stack

| Technology        | Purpose                          |
| ----------------- | -------------------------------- |
| React (JavaScript)| UI framework                     |
| Vite              | Build tool and dev server        |
| React Router DOM  | Client-side routing              |
| Axios             | HTTP client                      |
| React Hook Form   | Form handling and validation     |
| React Toastify    | Toast notifications              |
| React Icons       | Icon library                     |
| CSS Modules       | Scoped component styling         |

---

## Folder Structure

```
src/
├── api/
│   └── axios.js              # Shared Axios instance
├── services/
│   └── userService.js        # All API calls (CRUD)
├── hooks/
│   └── useUsers.js           # Custom hook for user state
├── components/
│   ├── Navbar/               # Top navigation bar
│   ├── Loader/               # Spinner & skeleton loader
│   ├── Error/                # Error display with retry
│   ├── UserTable/            # Desktop table view
│   ├── UserCard/             # Mobile card view
│   ├── UserForm/             # Reusable create/edit form
│   └── ConfirmDialog/        # Delete confirmation modal
├── pages/
│   ├── Home/                 # Users dashboard
│   ├── CreateUser/           # Create user form
│   ├── EditUser/             # Edit user form
│   ├── UserDetails/        # User profile page
│   └── NotFound/             # 404 page
├── routes/
│   └── AppRoutes.jsx         # Route definitions
├── App.jsx                   # Root component
└── main.jsx                  # Entry point
```

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Steps

1. **Clone or download the repository**

   ```bash
   git clone <repository-url>
   cd user-management
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Navigate to `http://localhost:5173`

---

## Available Scripts

| Script          | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start Vite development server            |
| `npm run build` | Build production bundle to `dist/`       |
| `npm run preview` | Preview the production build locally |
| `npm run lint`  | Run Oxlint on the codebase               |

---

## Routes

| Path           | Page          | Description                |
| -------------- | ------------- | -------------------------- |
| `/`            | Home          | List all users             |
| `/create`      | Create User   | Add a new user             |
| `/users/:id`   | User Details  | View full user profile     |
| `/edit/:id`    | Edit User     | Update an existing user    |
| `*`            | 404           | Page not found             |

---

## API

The app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) as a mock REST API:

| Method | Endpoint        | Action        |
| ------ | --------------- | ------------- |
| GET    | `/users`        | Fetch all     |
| GET    | `/users/:id`    | Fetch one     |
| POST   | `/users`        | Create        |
| PUT    | `/users/:id`    | Update        |
| DELETE | `/users/:id`    | Delete        |

> **Note:** JSONPlaceholder does not persist write operations. The app updates local state optimistically so create, edit, and delete changes are reflected in the UI during the session.

All HTTP calls are centralized in `src/services/userService.js`. Components never import Axios directly.

---

## Deployment

The project is ready to deploy on **Vercel** or **Netlify** without modification.

### Vercel

1. Push the project to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no extra configuration needed
4. Deploy

Or use the CLI:

```bash
npm run build
npx vercel --prod
```

### Netlify

1. Push the project to GitHub
2. Import on [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

Or drag-and-drop the `dist` folder after running `npm run build`.

SPA routing is handled via `public/_redirects` (Netlify) — Vercel handles this automatically for Vite projects.

---

## Architecture Notes

- **State management** — `useState`, `useEffect`, `useMemo`, and `useCallback` only (no Redux)
- **Separation of concerns** — API logic in services, UI in components, state in hooks
- **Error handling** — Every API call wrapped in try/catch/finally
- **Accessibility** — ARIA labels on interactive elements, semantic HTML

---

## License

MIT
