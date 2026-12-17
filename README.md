# TaskFlow — Student Task Management System

A full-stack student task manager built with HTML, CSS, vanilla JavaScript, Node.js, Express and MongoDB.

## Features
- Student registration, login and logout
- Password hashing with bcryptjs and JWT authentication
- Create, view, edit, complete and delete tasks
- Due dates, priority levels and task status
- Search, filter, sorting and dashboard counts
- Each account can access only its own tasks
- MongoDB persistence; tasks remain available across sessions/devices

## Project structure
```text
student-task-management/
├── index.html
├── style.css
├── script.js
├── README.md
├── .github/workflows/deploy.yml
└── server/
    ├── models/       # MongoDB User and Task schemas
    ├── middleware/   # JWT authentication
    ├── routes/       # Authentication and task APIs
    ├── src/server.js
    ├── .env.example
    └── package.json
```

## Requirements
- Node.js 20 or later
- MongoDB Atlas database (or local MongoDB)
- VS Code and a browser

## Run locally
1. Create a free MongoDB Atlas cluster and a database user. Add your current IP address under Network Access.
2. Copy `server/.env.example` to `server/.env` and fill in `MONGODB_URI` and a long random `JWT_SECRET`. Never commit `.env`.
3. In a terminal:
   ```bash
   cd server
   npm install
   npm run dev
   ```
4. Serve the project root using VS Code Live Server (right-click `index.html` → Open with Live Server). The default API URL is `http://localhost:5000/api`.
5. Open the Live Server page, create an account, and add a task.

If Live Server uses a different port/origin, add that exact origin to `CLIENT_ORIGIN` in `server/.env`, then restart the API.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Create student account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get current account (JWT required) |
| GET | `/api/tasks` | List signed-in user's tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

All `/api/tasks` routes require `Authorization: Bearer <token>`.

## Deployment overview
- Frontend: GitHub Pages (workflow in `.github/workflows/deploy.yml`).
- Backend: Render Web Service, root directory `server`, build command `npm install`, start command `npm start`.
- Database: MongoDB Atlas.
- On Render, set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN` (your exact GitHub Pages origin), and `NODE_ENV=production`.
- After Render gives you the service URL, update `API_BASE` at the top of `script.js` to `https://YOUR-RENDER-SERVICE.onrender.com/api`, then commit and push. Keep the `/api` suffix.
- In MongoDB Atlas Network Access, configure access for your hosted backend. For a simple classroom deployment you may temporarily use `0.0.0.0/0`; use stronger network restrictions for production where possible.

## Security notes
Passwords are hashed; raw passwords are never stored. JWTs expire after seven days. Task queries are scoped to the authenticated user's ID. The browser stores the short-lived access token in localStorage for this classroom demo; for a production application, prefer secure, HttpOnly cookies and add further security controls.

## Individual contribution
I independently planned, designed and developed the Student Task Management System. I built the user interface, implemented the Node.js and Express backend, designed MongoDB data models, added authentication and task APIs, integrated the frontend with the backend, tested the application, documented setup and deployment, and managed the GitHub repository.
