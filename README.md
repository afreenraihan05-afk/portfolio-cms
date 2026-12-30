# Personal Portfolio Website with Admin CMS

A full stack portfolio with a public website and a secure admin dashboard.

**Live website:** https://afreen-portfolio-three.vercel.app
**Live API:** https://portfolio-cms-api-flax.vercel.app

## Features
- Home, About, Projects (with technology filter), project details, Contact and 404 pages
- Admin login with hashed password and JWT
- Manage projects, skills, experience, education and messages
- Contact form with validation, honeypot, rate limit and email notification
- Dark and light mode, resume download, page titles, sitemap and robots.txt

## Tech Stack
React, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, Vercel

## Setup
1. Run `npm install` inside `server` and inside `client`.
2. Create `server/.env` with `MONGO_URI`, `JWT_SECRET`, `PORT=5001`, `CLIENT_URL`, `EMAIL_USER` and `EMAIL_PASS`.
3. Set the `ADMIN_PASSWORD` environment variable, then run `node --env-file=.env scripts/seedAdmin.js` in `server`.
4. Start the backend: `node --env-file=.env index.js`
5. Start the frontend in `client`: `npm run dev`

## API
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/login | Public | Admin login |
| GET | /api/projects | Public | Published projects |
| GET | /api/projects/all | Admin | All projects |
| POST | /api/projects | Admin | Create project |
| PUT, DELETE | /api/projects/:id | Admin | Update or delete project |
| GET | /api/skills, /api/experience | Public | List entries |
| POST | /api/skills, /api/experience | Admin | Create entry |
| PUT, DELETE | /api/skills/:id, /api/experience/:id | Admin | Update or delete entry |
| POST | /api/messages | Public | Send contact message |
| GET | /api/messages | Admin | List messages |
| DELETE | /api/messages/:id | Admin | Delete message |
