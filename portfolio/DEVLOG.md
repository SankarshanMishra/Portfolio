# AI-Assisted Portfolio Development Report

**Project:** Full-stack developer portfolio (React, Express.js and MongoDB)

This report describes five development tasks in which Code0 was used. Each entry states what was built, how the result was checked, and what I learned from it.

## 1. Backend setup

Code0 planned and built the backend. It created Mongoose models for projects and messages, and a separate model for the admin account. Controllers and routes handle the API calls, JWT authentication protects the admin routes, and input validation and error handling cover bad requests. A seed script loads the first project data.

**Verification:** I connected the server to MongoDB Atlas through environment variables and ran the seed script. The `/api/projects` route returned four projects, and the same data appeared in the Atlas collections.

**What I learned:** Routes call controllers, and controllers use the models, so each layer has one job. The database connection string is a secret, which is why it stays in an environment file outside the repository.

## 2. Authentication bug

Code0 reviewed the login code and found a defect. The Admin model hides the password hash from query results with the `select: false` setting, and the login controller never requested it. Because of this, no password could succeed. The controller now asks for the hash before the bcrypt comparison.

**Verification:** I logged in at `/admin` with the configured password.

**What I learned:** Mongoose leaves out a field marked `select: false` unless the query asks for it. A JWT is issued only after bcrypt confirms that the password matches the stored hash.

## 3. Seed script error

The seed script stopped with the message `Cannot find module '../models/Project'`. The script is in the `src` folder, and the models are in a folder beside it, so the path had to begin at the same level. I changed the import to `./models/Project`, and the script then filled the database.

**What I learned:** Node reads a relative path from the folder of the file that contains it. The folder in which the command is typed has no effect.

## 4. React frontend

Code0 built the frontend with React and Vite. The site has the main content sections, project filters, and a detail page for every project. The contact form sends messages to the API, and an admin panel manages projects and messages. Users can switch between a dark and a light theme, the choice is saved between visits, and animation is reduced for users who request it.

**Verification:** I opened every page, used the project filters, and sent a test message through the contact form. The message appeared in the admin panel.

**What I learned:** The frontend shows an error message when an API request fails. Form fields are checked in the browser first, and the server checks them again.

## 5. Automated tests

Code0 wrote three backend test suites, which cover projects, authentication and contact messages, and two frontend test files. There are 29 backend tests and 9 frontend tests.

**Verification:** I ran `npm test` in the `server` and `client` folders, and all 38 tests passed. I read the authentication tests, which check a correct login, a wrong password and access to protected routes.

**Known limitation:** React Router prints warnings about changes planned for version 7 during the test run. The tests pass despite the warnings.

**What I learned:** A test shows quickly when a change breaks existing behaviour. The login defect from task 2 is an example of a problem that a test can detect.

## Summary

Code0 produced the first version of each part. Before accepting the result, I ran the code, used the site in the browser, checked the database and read the tests.
