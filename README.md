# TaskFlow – Student Task Management System

TaskFlow is a MERN stack-based Student Task Management System that helps students organize, manage, and track their daily academic tasks efficiently.

The application provides task management features such as adding, viewing, editing, deleting, and completing tasks. It also includes priorities, deadlines, search, filters, sorting, dashboard statistics, and a responsive user interface.

## Features

- Add new student tasks.
- View all available tasks.
- Edit existing task details.
- Delete tasks.
- Mark tasks as completed or pending.
- Assign task priorities: High, Medium, and Low.
- Set deadlines for tasks.
- Search tasks by title.
- Filter tasks based on their status and priority.
- Sort tasks for better organization.
- Dashboard displaying task statistics.
- Responsive user interface.
- Input validation and error handling.

## Technology Stack

**Frontend**
- React.js
- Vite
- HTML
- CSS
- Axios

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- MongoDB Atlas
- npm

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── README.md
└── project_structure.txt
```

## Requirements

- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shravanikonda11/taskflow-student.git
cd taskflow-student
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the MongoDB connection string in `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` as a reference if required.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal. The default Vite URL is:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend server status |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/stats` | Retrieve dashboard statistics |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### Production Build

```bash
npm run build
```

## Database

TaskFlow uses MongoDB to store student task information. Mongoose is used to define schemas and interact with the database.

MongoDB Atlas can be used as the cloud database service.

## Future Enhancements

- User authentication and registration.
- Individual student accounts.
- Task reminder notifications.
- Calendar-based task management.
- Improved analytics and progress tracking.

## GitHub Repository

[https://github.com/shravanikonda11/taskflow-student](https://github.com/shravanikonda11/taskflow-student)

## Conclusion

TaskFlow provides a simple and effective way for students to organize their academic activities, manage deadlines, prioritize tasks, and monitor their progress through a centralized task management application.
