import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import TaskDashboard from './components/TaskDashboard';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('created');
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (priority) params.priority = priority;
      if (status) params.status = status;
      if (sort) params.sort = sort;
      const response = await axios.get(API_URL, { params });
      setTasks(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load tasks');
    }
  }, [search, priority, status, sort]);

  const loadStats = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`);
      setStats(response.data);
    } catch (err) {
      setStats({});
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const saveTask = async (form) => {
    try {
      if (editingTask) {
        await axios.put(`${API_URL}/${editingTask._id}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      setEditingTask(null);
      await Promise.all([loadTasks(), loadStats()]);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to save task');
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      await Promise.all([loadTasks(), loadStats()]);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to delete task');
    }
  };

  const toggleTask = async (task) => {
    try {
      await axios.put(`${API_URL}/${task._id}`, { completed: !task.completed });
      await Promise.all([loadTasks(), loadStats()]);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to update task');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setPriority('');
    setStatus('');
    setSort('created');
  };

  return (
    <main className="app-shell">
      <header>
        <div>
          <p className="eyebrow">Student workspace</p>
          <h1>TaskFlow</h1>
        </div>
      </header>
      {error && <div className="error-banner" role="alert">{error}</div>}
      <TaskDashboard stats={stats} />
      <div className="content-grid">
        <TaskForm editingTask={editingTask} onSubmit={saveTask} onCancel={() => setEditingTask(null)} />
        <section className="tasks-section">
          <div className="filters">
            <input
              aria-label="Search tasks"
              placeholder="Search tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select aria-label="Filter priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="">All priorities</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <select aria-label="Filter status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <select aria-label="Sort tasks" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="created">Newest</option>
              <option value="deadline">Deadline</option>
              <option value="priority">Priority</option>
            </select>
            <button type="button" className="secondary" onClick={resetFilters}>Reset</button>
          </div>
          <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={deleteTask} onToggle={toggleTask} />
        </section>
      </div>
    </main>
  );
}
