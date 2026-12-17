# TaskFlow - Student Task Management System

A MERN task manager for students with CRUD operations, priorities, deadlines,
search, filters, sorting, completion tracking, dashboard statistics, and a responsive UI.

## Requirements

- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `MONGO_URI` in `backend/.env` to a valid MongoDB connection string. The API runs at
`http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.
The frontend uses `VITE_API_URL` from `.env`; the default is
`http://localhost:5000/api/tasks`.

## Tests

```bash
cd backend
npm test
```

```bash
cd frontend
npm test
npm run build
```

## API

- `GET /api/health`
- `GET /api/tasks`
- `GET /api/tasks/stats`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
