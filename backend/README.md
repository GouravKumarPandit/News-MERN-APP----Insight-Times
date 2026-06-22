# News Website API

A RESTful backend API for a news website, built with **Node.js** and **Express**. It provides public endpoints for reading articles, categories, and comments, plus a protected admin panel for managing content, users, and site settings.

## Features

- **Articles** — Create, read, update, and delete news articles with images
- **Categories** — Organize articles with auto-generated URL slugs
- **Comments** — Readers can post comments; admins approve or reject them
- **User management** — Admin and author roles with JWT-based authentication
- **Site settings** — Configurable website title, logo, and footer description
- **Search** — Search articles by keyword
- **Caching** — In-memory caching for frequently accessed data (latest news, categories, settings)
- **Response compression** — Gzip compression for API responses

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express 5 | Web framework |
| MongoDB + Mongoose | Database & ODM |
| JWT + bcryptjs | Authentication & password hashing |
| Multer | Image uploads |
| express-validator | Request validation |
| node-cache | In-memory caching |

## Project Structure

```
News Website API/
├── app.js                 # Application entry point
├── controllers/           # Route handlers
├── middleware/            # Auth, validation, file upload
├── models/                # Mongoose schemas
├── routes/
│   ├── admin.js           # Admin panel routes
│   └── frontend.js        # Public API routes
├── services/              # Shared business logic
├── utils/                 # Helper utilities
└── public/uploads/        # Uploaded images
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)

## Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd "News Website API"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/news-website
   JWT_SECRET=your-secret-key-here
   ```

4. **Create the uploads directory**

   ```bash
   mkdir -p public/uploads
   ```

5. **Start the server**

   ```bash
   npm start
   ```

   The API will be available at `http://localhost:3000` (or the port set in `.env`).

## API Endpoints

### Public Routes (`/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Get all news articles with categories and site data |
| `GET` | `/category/:name` | Get articles by category slug |
| `GET` | `/single/:id` | Get a single article with approved comments |
| `GET` | `/search` | Search articles |
| `GET` | `/author/:id` | Get articles by author |
| `POST` | `/single/:id/comment` | Submit a comment on an article |

### Admin Routes (`/admin`)

Authentication is required via an HTTP-only cookie (`token`) set after login.

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/admin/index` | Admin login | Public |
| `GET` | `/admin/logout` | Logout | Authenticated |
| `GET` | `/admin/dashboard` | Dashboard data | Authenticated |
| `GET` | `/admin/settings` | View site settings | Admin |
| `POST` | `/admin/save-settings` | Update site settings | Admin |
| `GET/POST` | `/admin/users` | Manage users | Admin |
| `GET/POST` | `/admin/category` | Manage categories | Admin |
| `GET/POST` | `/admin/news` | Manage articles | Authenticated |
| `GET/POST/DELETE` | `/admin/comments` | Manage comments | Authenticated |

## User Roles

| Role | Permissions |
|------|-------------|
| **admin** | Full access — users, categories, articles, comments, and settings |
| **author** | Can manage their own news articles and moderate comments |

## Response Format

All endpoints return JSON in a consistent shape:

```json
{
  "success": true,
  "message": "News found!",
  "data": { }
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

## License

ISC
