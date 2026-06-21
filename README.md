# Task Management Application

A full-stack Task Management app built with **Next.js** (frontend) and **Node.js + Express** (backend).

## Features
- Full CRUD: Create, Read, Update, Delete tasks
- Material UI Table, Modal dialogs, Snackbar notifications
- Bootstrap responsive navbar and stat cards
- Priority levels (High/Medium/Low) with color badges and progress bars
- Task completion toggle with strikethrough styling
- Filter tasks by All / Pending / Completed

## Tech Stack
| Layer | Tech |
|-------|------|
| Frontend | Next.js 13, React 18, Material UI v5, Bootstrap 5 |
| Backend | Node.js, Express 4, UUID |
| HTTP Client | Axios |
| Storage | JSON file (tasks.json) |

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev      # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev      # runs on http://localhost:3000
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tasks | Get all tasks |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

## Task Model
```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "completed": false,
  "priority": "high | medium | low",
  "createdAt": "ISO date"
}
```

## Deployment
- **Backend**: Deploy to [Render](https://render.com) — set start command to `node server.js`
- **Frontend**: Deploy to [Vercel](https://vercel.com) — set `NEXT_PUBLIC_API_URL` env var to your Render URL
