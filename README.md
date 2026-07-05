<div align="center">

# 🌊 NoteFlow AI

### Your intelligent, beautifully designed note-taking companion

A full-stack AI-powered note-taking application built with **React**, **Node.js**, **Express**, and **MongoDB** — featuring glassmorphism design, dark/light themes, smart note organization, and a built-in AI Copilot assistant.

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js&logoColor=white&style=flat-square)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white&style=flat-square)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?logo=mongodb&logoColor=white&style=flat-square)](https://mongodb.com)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-purple?style=flat-square)](LICENSE)

</div>

---

## ✨ Features

- 📝 **Rich Note Editor** — Full-featured three-column editor with title, content, categories, color accents, and tags
- 📌 **Smart Organization** — Pin, archive, and trash notes with one click
- 🏷️ **Tags & Categories** — Filter notes by custom tags and categories (Work, Personal, Study, Ideas, etc.)
- 🤖 **AI Copilot** — Built-in assistant to summarize notes, extract action items, and draft new notes
- 🎨 **Premium Design** — Glassmorphism UI with animated gradients, dark/light/auto theme support
- 🔔 **Real-time Feedback** — Auto-save status indicators, toast notifications, and smooth animations
- 📱 **Fully Responsive** — Adaptive single-column mobile layout with native-feeling navigation flow
- 🔐 **JWT Authentication** — Secure register, login, and protected routes with token-based auth
- ⚡ **Framer Motion** — Fluid page transitions, card animations, and micro-interactions throughout

---

## 🖥️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI Component Library |
| Vite 6 | Build tool & dev server |
| React Router DOM 7 | Client-side routing |
| Framer Motion | Animations & transitions |
| React Icons | Icon library |
| Axios | HTTP client with interceptors |
| React Toastify | Toast notifications |
| Vanilla CSS | Custom design system with CSS variables |

### Backend
| Technology | Purpose |
|---|---|
| Node.js 24 | JavaScript runtime |
| Express 4 | Web framework |
| MongoDB + Mongoose | Database & ODM |
| JWT (jsonwebtoken) | Authentication tokens |
| bcryptjs | Password hashing |
| Helmet | Security headers |
| Morgan | HTTP request logging |
| Compression | Response compression |
| CORS | Cross-origin resource sharing |
| dotenv | Environment variable management |

---

## 📁 Project Structure

```
NoteFlow-AI/
├── Frontend/                   # React + Vite frontend application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── common/         # Shared utilities (Avatar, Badges, Dropdown, etc.)
│   │   │   ├── dashboard/      # Dashboard-specific (StatsCard, WelcomeBanner, QuickActions)
│   │   │   ├── layout/         # Layout components (Sidebar, Navbar)
│   │   │   ├── Modal/          # Note creation & editing modal
│   │   │   └── notes/          # Note components (NoteCard, NotesGrid)
│   │   ├── context/            # React Contexts (AuthContext, NotesContext)
│   │   ├── hooks/              # Custom hooks (useNotes)
│   │   ├── layouts/            # Page layouts (DashboardLayout)
│   │   ├── pages/              # Route-level page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Notes.jsx
│   │   │   ├── Archive.jsx
│   │   │   ├── Trash.jsx
│   │   │   ├── Assistant.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── routes/             # App routing configuration
│   │   ├── services/           # API service layer (Axios instances)
│   │   ├── styles/             # Global CSS design system
│   │   │   ├── variables.css   # Design tokens (colors, spacing, typography)
│   │   │   ├── global.css      # Base styles & resets
│   │   │   ├── utilities.css   # Utility classes
│   │   │   └── animations.css  # Keyframe animations
│   │   └── utils/              # Helper functions
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── backend/                    # Node.js + Express REST API
    ├── config/
    │   └── db.js               # MongoDB connection setup
    ├── controllers/
    │   ├── authController.js   # Register, login, profile
    │   └── noteController.js   # CRUD + pin/archive/trash operations
    ├── middleware/
    │   └── authMiddleware.js   # JWT token verification
    ├── models/                 # Mongoose schemas (User, Note)
    ├── routes/
    │   ├── authRoutes.js       # /api/auth/*
    │   └── noteRoutes.js       # /api/notes/*
    ├── utils/
    │   └── generateToken.js    # JWT token generation
    ├── server.js               # Express app entry point
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local) or a [MongoDB Atlas](https://www.mongodb.com/atlas) account
- `npm` or `yarn`

### 1. Clone the Repository

```bash
git clone https://github.com/theaadityatiwari-dev/NoteFlow-AI.git
cd NoteFlow-AI
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
# Server
PORT=5001

# MongoDB
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/noteflow?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
```

Start the backend development server:

```bash
npm run dev
```

The API will be available at `http://localhost:5001`.

### 3. Setup the Frontend

```bash
cd ../Frontend
npm install
```

Create a `.env` file in the `Frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:5001/api
```

Start the frontend development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`.

---

## 🔌 API Reference

### Auth Routes — `/api/auth`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/register` | Public | Register a new user |
| `POST` | `/login` | Public | Log in and receive JWT token |
| `GET` | `/profile` | Protected | Get the authenticated user's profile |

### Note Routes — `/api/notes`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/` | Protected | Create a new note |
| `GET` | `/` | Protected | Get all active notes |
| `GET` | `/archived` | Protected | Get all archived notes |
| `GET` | `/trashed` | Protected | Get all trashed notes |
| `PUT` | `/:id` | Protected | Update a note by ID |
| `DELETE` | `/:id` | Protected | Permanently delete a note |
| `PATCH` | `/:id/pin` | Protected | Toggle pin status |
| `PATCH` | `/:id/archive` | Protected | Toggle archive status |
| `PATCH` | `/:id/trash` | Protected | Toggle trash status |

> **Authentication**: All protected routes require an `Authorization: Bearer <token>` header.

---

## 🎨 Design System

NoteFlow AI uses a custom CSS design system built on CSS custom properties (variables), offering:

- **Color Palette**: Purple-indigo brand gradient (`#5B6EF5` → `#9B5DE5`) with full dark/light/auto theme support
- **Typography**: `Inter` for UI text, `Poppins` for display headings, `JetBrains Mono` for code & numbers
- **Spacing**: 4px base grid with tokens from `--space-1` (4px) to `--space-20` (80px)
- **Motion**: Carefully tuned easing curves and duration tokens for premium feel animations
- **Glassmorphism**: `.glass` and `.glass-strong` utility classes with backdrop blur and subtle borders

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Behaviour |
|---|---|
| `> 1024px` | Full three-column Notes editor; Sidebar is visible and collapsible |
| `768px – 1024px` | Compact two-sidebar columns; hamburger menu for main sidebar |
| `< 768px` | Full single-column mobile flow; swipe-style navigation between Folders → Notes List → Editor |
| `< 640px` | Modals and profile cards stack vertically; fonts and padding scale down |

---

## 🛠️ Available Scripts

### Frontend (`/Frontend`)

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server at `localhost:5173` |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Backend (`/backend`)

| Script | Description |
|--------|-------------|
| `npm run dev` | Start server with nodemon (auto-restart) |
| `npm start` | Start server with Node.js |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ by **Mohit Tiwari**

⭐ Star this repo if you found it helpful!

</div>
