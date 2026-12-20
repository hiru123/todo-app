# Todo App

A full stack task management application with user authentication, built as a portfolio project to demonstrate full stack development skills.

🔗 **Live Demo:** (https://todo-app-six-virid-93.vercel.app)
🔗 **Backend API:** (https://todo-app-backend-z46m.onrender.com)

## Features

- User authentication (signup/login) with JWT tokens
- Secure password hashing with bcrypt
- Create, read, update, and delete tasks (CRUD)
- Protected routes — only logged-in users can access their tasks
- Each user only sees and manages their own tasks
- Mark tasks as complete/incomplete
- Responsive, clean UI

## Tech Stack

**Frontend:**
- React
- React Router (client-side routing)
- Axios (API requests)
- Context API (auth state management)

**Backend:**
- Node.js
- Express.js
- PostgreSQL (hosted on Supabase)
- JWT (JSON Web Tokens) for authentication
- bcrypt for password hashing

**Deployment:**
- Frontend: Vercel
- Backend: Render
- Database: Supabase (PostgreSQL)

## Project Structure

```
todo-app/
├── client/          # React frontend
│   └── src/
│       ├── components/   # Login, Signup, TaskList, ProtectedRoute
│       ├── context/      # AuthContext (global auth state)
│       └── api/          # Axios instance with JWT interceptor
└── server/          # Express backend
    ├── routes/      # authRoutes, taskRoutes
    ├── middleware/  # JWT verification middleware
    └── server.js
```

## API Endpoints

| Method | Endpoint             | Description                  | Auth Required |
|--------|-----------------------|-------------------------------|----------------|
| POST   | `/api/auth/signup`   | Register a new user           | No             |
| POST   | `/api/auth/login`    | Log in and receive a token    | No             |
| GET    | `/api/tasks`         | Get all tasks for the user    | Yes            |
| POST   | `/api/tasks`          | Create a new task             | Yes            |
| PUT    | `/api/tasks/:id`      | Update a task                 | Yes            |
| DELETE | `/api/tasks/:id`      | Delete a task                 | Yes            |

## Running Locally

### Backend
```bash
cd server
npm install
# create a .env file with DATABASE_URL, JWT_SECRET, PORT
npm run dev
```

### Frontend
```bash
cd client
npm install
npm start
```

## What I Learned

- Building and securing a REST API with Express
- Implementing JWT-based authentication from scratch
- Managing global state in React with Context API
- Connecting a React frontend to a custom backend API
- Deploying a full stack application (separate frontend/backend hosting)

## Future Improvements

- Task categories/tags
- Due dates and reminders
- Search and filter functionality
- Dark mode

---

Built by Hiral Parekh — [your-portfolio-link] | [your-linkedin] | https://github.com/hiru123