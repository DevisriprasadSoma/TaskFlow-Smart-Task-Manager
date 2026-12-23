
# TaskFlow – Smart Task Manager

TaskFlow is a full-stack task management application designed to help users organize their daily activities, manage priorities, track progress, and stay productive.

Built using React, Python FastAPI, and SQLite, the application provides a clean dashboard with task management functionality and persistent data storage.

## Application Screenshots

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### Add Task
![Add Task](screenshots/add-task.png)

### Task Management
![Task Management](screenshots/task-management.png)

## Features

- Create new tasks with title and description.
- Edit existing task details.
- Delete tasks.
- Mark tasks as completed or pending.
- Set task priorities: Low, Medium, and High.
- Assign due dates to tasks.
- Search tasks by title or description.
- Filter tasks by All, Pending, and Completed.
- Dashboard statistics for total, pending, and completed tasks.
- Persistent storage using SQLite.
- Responsive dashboard interface.

## Tech Stack

### Frontend
- React.js
- JavaScript
- CSS3
- Vite
- Lucide React

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic

### Database
- SQLite

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Swagger UI

## Project Structure

```text
task-manager-app/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskList.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Setup


### 1. Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/DevisriprasadSoma/TaskFlow-Smart-Task-Manager.git
cd TaskFlow-Smart-Task-Manager
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
python -m uvicorn main:app --reload
```

**Backend URL:** http://127.0.0.1:8000

**API Documentation (Swagger UI):** http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/{task_id}` | Retrieve a specific task |
| PUT | `/tasks/{task_id}` | Update a task |
| PATCH | `/tasks/{task_id}/complete` | Toggle task completion |
| DELETE | `/tasks/{task_id}` | Delete a task |

## Database

TaskFlow uses SQLite with SQLAlchemy ORM for storing task information.

The database is created automatically when the backend initializes.

## Future Enhancements

- User authentication and authorization.
- Task deadlines and reminder notifications.
- Dashboard analytics and productivity reports.
- Cloud database integration.
- Live application deployment.

## Author

**Devi Sri Prasad Soma**

- GitHub: [DevisriprasadSoma](https://github.com/DevisriprasadSoma)
- LinkedIn: [Devi Sri Prasad Soma](https://linkedin.com/in/devi-sri-prasad-soma-210ab233b/)

---

If you find this project useful, feel free to explore the repository!
