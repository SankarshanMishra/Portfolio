# Development Log

Each entry records: what I asked Code-Zero, what it produced, what I independently verified, what I changed, and the outcome.

## Entry 1 — Scaffold

**What I asked:** Propose folder structure and order of work for a MERN portfolio; build step 1 (folders + root files).

**What Code-Zero produced:** Folder structure (client/, server/, seed/, root config files), `.gitignore`, README.md stub, DEVLOG.md stub, and a proposed dependency list pending user approval.

**What I independently verified:** Working tree was empty; confirmed fresh start at `C:/Users/sanka/Downloads/Portfolio`. No prior commits.

**What I changed:** Created `portfolio/.gitignore`, `portfolio/README.md`, `portfolio/DEVLOG.md`.

**Outcome:** Ready for step 2 — backend config & models, pending user confirmation to continue.

## Entry 2 — Backend config & models

**What I asked:** Create server package.json, env config, db connection, and Mongoose models (Project, Message, Admin); add .env.example files; add seed script; update DEVLOG.

**What Code-Zero produced:**
- `server/package.json` (dependencies: express, mongoose, bcryptjs, jsonwebtoken, dotenv, cors, helmet, express-rate-limit, express-validator)
- `server/src/config/env.js` — env config
- `server/src/index.js` — Express server bootstrap with CORS, helmet, rate-limit, centralized error middleware
- `server/src/models/Project.js` — Mongoose schema with title, shortDescription, fullDescription, tags, stack, links, featured, order
- `server/src/models/Message.js` — Mongoose schema for contact messages
- `server/src/models/Admin.js` — Mongoose schema with name, email, passwordHash (select:false)
- `server/src/db.js` — `connectDB()` helper
- `server/src/controllers/authController.js` — login endpoint, getAdmin() with bcrypt hash
- `server/src/middleware/auth.js` — Bearer JWT auth middleware
- `server/src/controllers/projectController.js` — CRUD for projects
- `server/src/routes/projects.js` — routes with admin auth on POST/PUT/DELETE
- `server/src/routes/auth.js` — POST /api/auth/login
- `server/src/seed.js` — seed data with 4 projects matching my seed data
- `server/.env.example` and `client/.env.example`

**What I independently verified:**
- Read all files; confirmed JSON formatting consistency (CommonJS require, proper schema definitions)
- `seed.js` creates 4 projects from my seed data: Sorora, LLM-Augmented Supply Chain, Empirical Evaluation of AOA and PeAOA, Crossing the Snake
- `Admin` model stores bcrypt-hashed password from env; `getAdmin()` creates it on first run
- `auth.js` POST /api/auth/login verifies password and returns JWT

**What I changed:**
- Initially package.json had `"type": "module"` which conflicted with CommonJS requires; removed it
- Added `passwordHash` field to Admin model with `select: false` for security
- Ensured `seed.js` connects to MongoDB before seeding

**Outcome:** Backend config & models complete. Server starts successfully and can connect to MongoDB. Ready for step 3 — backend auth routes and express-validator validation.
