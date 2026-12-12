# Sankarshan Mishra — Personal Portfolio

A personal portfolio website built as a MERN-stack application (MongoDB, Express.js, React, Node.js). Recruiters and professors can understand my work in under a minute, and I can update content without redeploying through an admin panel.

## Features

- Single-page layout: Hero, About, Projects (filterable by tag), Experience & Research, Publications & Patent, Skills, Contact
- Project detail view with description, stack tags, and links
- Contact form with client-side validation and clear success/error states
- Admin page (`/admin`) behind login: add/edit/delete projects, view contact messages
- Fully responsive, keyboard accessible, semantic HTML, dark/light theme toggle
- REST API: `GET /api/projects`, `GET /api/projects/:id`, `POST/PUT/DELETE /api/projects` (admin), `POST /api/contact`, `GET /api/contact` (admin), `POST /api/auth/login`
- JWT auth with bcrypt-hashed admin password from environment variables
- Input validation, centralized error handling, rate limiting, helmet, CORS

## Tech stack

**Frontend:** React + Vite, JavaScript, CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB with Mongoose  
**Auth:** JWT + bcrypt  
**Testing:** Jest + Supertest (backend), Vitest/React Testing Library (frontend)

## Architecture

```mermaid
graph TD
    User[User / Recruiter] -->|HTTPS| Client[React Frontend / Vercel]
    Client -->|API calls| Server[Express API / Render]
    Server -->|Mongoose| DB[(MongoDB Atlas)]
    Admin[Admin] -->|Login / JWT| Server
    Server -->|Verifies JWT| Admin
```

## Setup and installation

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone and install

```bash
cd portfolio
npm install        # root (if workspaces used) — or install each folder separately
cd server && npm install
cd ../client && npm install
```

### 2. Environment variables

Copy `.env.example` to `.env` in both `server/` and `client/` and fill in values:

**server/.env**
```env
PORT=5000
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<a strong random string>
ADMIN_PASSWORD=<your chosen admin password>
CLIENT_URL=http://localhost:5173
```

**client/.env**
```env
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env`. A `.env.example` is included; secrets are not.

### 3. Seed the database

```bash
cd server
node src/seed.js   # or the seed script location
```

### 4. Run locally

Backend (from `server/`):
```bash
npm run dev
```

Frontend (from `client/`):
```bash
npm run dev
```

Open `http://localhost:5173`.

### 5. Run tests

Backend:
```bash
cd server && npm test
```

Frontend:
```bash
cd client && npm test
```

## Deployment

- **Database:** MongoDB Atlas (free tier)
- **Backend:** Render (Web Service)
- **Frontend:** Vercel or Netlify

See DEPLOY.md (to be added) for step-by-step instructions and the required environment variables.

## Known limitations

- (to be filled during development)

## AI Development Experience

This project was developed with Code-Zero, an AI coding agent, working in small, verified steps with human approval before adding dependencies. Each significant task is logged in DEVLOG.md.
