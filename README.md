# Insight Times — News MERN App

A full-stack news portal built with the **MERN stack**. Readers can browse articles by category, search, read full stories, and leave comments. Admins and authors manage content through a modern dashboard with role-based access.

## Screenshots

### Frontend (Public Site)

![Frontend — Home page with latest stories, categories, and sidebar](docs/screenshots/frontend.png)

### Backend (Admin Panel)

![Backend — Admin dashboard with articles, categories, users, and settings](docs/screenshots/backend.png)

---

## Features

### Public website
- Home page with featured article and news grid
- Browse articles by category with active nav highlighting
- Full article pages with images and author info
- Search articles by keyword
- Author profile pages
- Reader comments (moderated before publishing)
- Responsive layout with sidebar (latest news + categories)
- Configurable site title, logo, footer text, and social links

### Admin panel
- JWT cookie-based authentication
- Dashboard with article, category, and user counts
- Article CRUD with image upload
- Category management (admin)
- User management with **admin** and **author** roles (admin)
- Comment moderation — approve, reject, or delete
- Site settings — logo, title, footer, LinkedIn, GitHub, Instagram URLs

---

## Tech stack

| Layer | Technologies |
|-------|----------------|
| **Frontend** | React 19, Vite, Tailwind CSS 4, React Router 7, Axios |
| **Backend** | Node.js, Express 5, Mongoose 9 |
| **Database** | MongoDB |
| **Auth** | JWT (HTTP-only cookies), bcryptjs |
| **Uploads** | Multer (JPEG/PNG, 5 MB max) |
| **Other** | express-validator, node-cache, compression, CORS |

---

## Project structure

```
News MERN APP/
├── backend/                 # Express REST API
│   ├── app.js               # Server entry point
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth, validation, multer
│   ├── models/              # Mongoose schemas
│   ├── routes/
│   │   ├── admin.js         # Protected admin routes
│   │   └── frontend.js      # Public API routes
│   ├── services/            # Shared logic (caching)
│   ├── scripts/
│   │   └── seedAdmin.js     # Create first admin user
│   └── public/uploads/      # Uploaded images
├── frontend/                # React SPA
│   ├── src/
│   │   ├── api/             # Axios client & endpoints
│   │   ├── components/      # UI, layout, news, comments
│   │   ├── context/         # Auth context
│   │   └── pages/           # Public & admin pages
│   └── .env                 # VITE_API_URL
├── docs/screenshots/        # README images
├── BACKEND_CHANGES.md       # Backend fix changelog
└── README.md
```

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/) (local or [Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "News MERN APP"
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/news-website
JWT_SECRET=your-secret-key-here
CLIENT_URL=http://localhost:5173
```

Create the uploads folder and seed the first admin:

```bash
mkdir -p public/uploads
node scripts/seedAdmin.js
```

Start the API:

```bash
npm start
```

API runs at **http://localhost:3000**

### 3. Frontend setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Start the dev server:

```bash
npm run dev
```

Frontend runs at **http://localhost:5173**

### 4. Log in

Open **http://localhost:5173/admin/login**

Default seeded credentials (change after first login):

| Field | Value |
|-------|-------|
| Username | `gourav` |
| Password | `123456` |

> Edit `backend/scripts/seedAdmin.js` before running if you want different credentials.

---

## User roles

| Role | Access |
|------|--------|
| **admin** | Full access — users, categories, articles, comments, settings |
| **author** | Manage own articles and moderate comments on their posts |

---

## API overview

### Public routes (`/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Home — all articles + sidebar data |
| `GET` | `/category/:slug` | Articles by category |
| `GET` | `/single/:id` | Single article + approved comments |
| `GET` | `/search?q=` | Search articles |
| `GET` | `/author/:id` | Articles by author |
| `POST` | `/single/:id/comment` | Submit a comment |

### Admin routes (`/admin`)

Protected via HTTP-only `token` cookie. See [backend/README.md](backend/README.md) for the full endpoint list.

---

## Environment variables

| Variable | Location | Description |
|----------|----------|-------------|
| `PORT` | backend | API port (default `3000`) |
| `MONGODB_URI` | backend | MongoDB connection string |
| `JWT_SECRET` | backend | Secret for signing JWTs |
| `CLIENT_URL` | backend | Frontend origin for CORS |
| `VITE_API_URL` | frontend | Backend API base URL |

---

## Scripts

| Command | Location | Description |
|---------|----------|-------------|
| `npm start` | `backend/` | Start API with nodemon |
| `npm run dev` | `frontend/` | Start Vite dev server |
| `npm run build` | `frontend/` | Production build |
| `node scripts/seedAdmin.js` | `backend/` | Create first admin user |

---

## Notes

- Do **not** insert users directly in MongoDB with plain-text passwords — use the seed script or admin panel so bcrypt hashing is applied.
- Backend bug fixes applied for SPA integration are documented in [BACKEND_CHANGES.md](BACKEND_CHANGES.md).
- Detailed API documentation: [backend/README.md](backend/README.md).

---

## License

ISC
