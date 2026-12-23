
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  ListTodo,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { taskAPI } from "./services/api";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [notice, setNotice] = useState("");

  // Fetch tasks from the backend
  async function loadTasks() {
    try {
      setLoading(true);
      setError("");

      const data = await taskAPI.getAll();
      setTasks(data);
    } catch (err) {
      setError(
        err.message || "Unable to load tasks. Check the backend server."
      );
    } finally {
      setLoading(false);
    }
  }

  // Load tasks when the application starts
  useEffect(() => {
    loadTasks();
  }, []);

  // Calculate task statistics
  const counts = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length,
  }), [tasks]);

  // Apply status filter and search
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "pending" && !task.completed) ||
        (activeFilter === "completed" && task.completed);

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        (task.description || "").toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [tasks, activeFilter, searchQuery]);

  // Create or update a task
  async function handleSubmit(formData) {
    try {
      if (editingTask) {
        await taskAPI.update(editingTask.id, {
          ...formData,
          completed: editingTask.completed,
        });
      } else {
        await taskAPI.create(formData);
      }

      setNotice(
        editingTask
          ? "Task updated successfully."
          : "Task created successfully."
      );

      setIsFormOpen(false);
      setEditingTask(null);

      await loadTasks();
    } catch (err) {
      throw err;
    }
  }

  // Toggle task completion
  async function handleToggle(id) {
    try {
      await taskAPI.toggleComplete(id);
      setNotice("Task status updated.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  // Open the edit form
  function handleEdit(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  // Delete a task
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await taskAPI.delete(id);
      setNotice("Task deleted successfully.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  // Open a blank task form
  function handleAddTask() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      <main className="main-content">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddTask={handleAddTask}
        />

        <section className="dashboard-content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h2>Your productivity at a glance</h2>
              <p className="section-description">
                Plan your day, prioritize what matters, and get things done.
              </p>
            </div>
          </div>

          <div className="stats-grid">
            <StatCard
              label="Total Tasks"
              value={counts.total}
              icon={<ListTodo />}
            />

            <StatCard
              label="Pending"
              value={counts.pending}
              icon={<Clock3 />}
            />

            <StatCard
              label="Completed"
              value={counts.completed}
              icon={<CheckCircle2 />}
            />
          </div>

          <div className="task-section-header">
            <div>
              <h2>
                {activeFilter === "all"
                  ? "All Tasks"
                  : activeFilter === "pending"
                    ? "Pending Tasks"
                    : "Completed Tasks"}
              </h2>
              <p>{filteredTasks.length} tasks shown</p>
            </div>
          </div>

          {error && (
            <div className="alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
              <button onClick={loadTasks}>Retry</button>
            </div>
          )}

          {notice && !error && (
            <p className="success-notice">{notice}</p>
          )}

          <TaskList
            tasks={filteredTasks}
            loading={loading}
            searchQuery={searchQuery}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>

        <TaskForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }}
          onSubmit={handleSubmit}
          editingTask={editingTask}
        />
      </main>
    </div>
  );
}

// Reusable statistics card
function StatCard({ label, value, icon }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </article>
  );
}
export default App;
