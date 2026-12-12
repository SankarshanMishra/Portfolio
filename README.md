# Developer Portfolio (MERN Stack)

A personal portfolio website built with MongoDB, Express.js, React.js and Node.js. A recruiter or professor can read about my work in about one minute, and I can change the content from an admin page without deploying the site again.



## Features

- One-page site with Hero, About, Projects, Experience and Research, Publications and Patent, Skills and Contact sections.
- Projects are loaded from the API. Visitors can filter them by tag (Web, ML/Research, Systems) and open a detail page for each project at `/projects/:id`.
- Contact form with validation in the browser and on the server. Messages are saved in MongoDB.
- Admin page at `/admin`. After signing in with the admin password, I can add, edit and delete projects and read contact messages. An expired login sends the user back to the sign-in screen.
- Dark and light themes, with the choice saved between visits.
- Mobile menu, a skip-to-content link, visible keyboard focus and support for reduced motion.

## Technologies

| Part | Technology |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose (MongoDB Atlas in the cloud) |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| Validation and security | express-validator, rate limiting, CORS |
| Tests | Jest and Supertest (backend), Vitest and Testing Library (frontend) |
| Hosting | Render (API), Vercel (frontend), MongoDB Atlas (database) |

## Architecture

```mermaid
flowchart LR
  V[Visitor browser] --> C[React app on Vercel]
  A[Admin browser] --> C
  C -->|REST API| S[Express API on Render]
  S --> M[(MongoDB Atlas)]
```

The repository has two main folders inside `portfolio/`:

- `client/` holds the React application.
- `server/` holds the Express API. Inside it, routes receive requests, controllers hold the logic, and models define the data stored in MongoDB.

Main API routes:

| Method | Route | Access |
| --- | --- | --- |
| GET | `/api/projects`, `/api/projects/:id` | Public |
| POST, PUT, DELETE | `/api/projects` | Admin only |
| POST | `/api/contact` | Public |
| GET | `/api/contact` | Admin only |
| POST | `/api/auth/login` | Public |

## Setup and Installation

**Requirements:** Node.js 20 or newer, and a MongoDB database (a free MongoDB Atlas cluster works).

1. Clone the repository and open the project folder:

   ```bash
   git clone https://github.com/SankarshanMishra/Portfolio.git
   cd Portfolio/portfolio
   ```

2. Install the backend packages and create the environment file:

   ```bash
   cd server
   npm install
   cp .env.example .env      # on Windows: copy .env.example .env
   ```

3. Open `server/.env` and set these values:

   | Variable | Purpose |
   | --- | --- |
   | `PORT` | Server port, for example `5000` |
   | `MONGO_URI` | MongoDB connection string |
   | `JWT_SECRET` | Long random string used to sign login tokens |
   | `ADMIN_PASSWORD` | Password for the admin page |
   | `CLIENT_URL` | Address of the frontend, for example `http://localhost:5173` |

4. Install the frontend packages. If `client/.env.example` exists, copy it to `client/.env` and set the API address in it.

   ```bash
   cd ../client
   npm install
   ```

## Running the Application

Use two terminals.

```bash
# Terminal 1: API (from portfolio/server)
node src/seed.js     # first run only, adds the starting projects
npm run dev          # starts the API on port 5000

# Terminal 2: frontend (from portfolio/client)
npm run dev          # starts the site on http://localhost:5173
```

Open http://localhost:5173. To manage content, go to http://localhost:5173/admin and sign in with `ADMIN_PASSWORD`.

**Run the tests:**

```bash
cd server && npm test    # 29 backend tests
cd client && npm test    # 9 frontend tests
```

## Screenshots
<img width="1920" height="1080" alt="Screenshot 2026-12-13 001500" src="https://github.com/user-attachments/assets/9d1faba4-9036-4416-ad72-808f0b7f6346" />
<img width="1920" height="1080" alt="Screenshot 2026-12-13 001511" src="https://github.com/user-attachments/assets/71dc190e-a8a1-4660-8547-b97b3e3f2de2" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/6f1d87ab-7dd9-4029-954e-5ca21acc2e48" />


## AI Development Experience

I used the Code0 VS Code extension to plan and build most of the application. Code0 produced a first version of each part, and I then ran the code myself, used the site in the browser, checked the data in MongoDB Atlas and read the tests before I accepted the result. The full log of what I asked, what Code0 did and what I checked is in [DEVLOG.md](portfolio/DEVLOG.md).

### Tasks Completed with Code0

1. **Backend setup.** Code0 built the Express API, the Mongoose models, JWT authentication, validation and the seed script. I checked it by running the seed script and reading the four projects from `/api/projects` and from Atlas.
2. **Authentication bug.** Code0 found that admin login could never succeed, because the Admin model hides the password hash and the login code did not request it. I checked the fix by signing in at `/admin`.
3. **Seed script error.** The seed script failed with a wrong import path. I changed `../models/Project` to `./models/Project` and ran the script again.
4. **React frontend.** Code0 built the site, the project filters, the contact form and the admin page. I opened every page and sent a test message that appeared in the admin panel.
5. **Automated tests.** Code0 wrote the backend and frontend tests. I ran all 38 and read the authentication tests.

## Known Limitations

- The admin page uses one shared password and has no separate user accounts.
- React Router prints warnings about version 7 changes during the frontend tests. The tests pass.
- The contact route has rate limiting, so a visitor who sends many messages in a short time is blocked for a while.
- The free hosting plans can take a few seconds to wake up after a period of no use.

## Credits

TODO: list any third-party libraries, fonts or images that need credit, with their licences.

## Author

Sankarshan Mishra: [GitHub](https://github.com/SankarshanMishra) | [LinkedIn](https://www.linkedin.com/in/sankarshanmishra/)

