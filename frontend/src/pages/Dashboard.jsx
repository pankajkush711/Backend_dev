import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  // 🔐 Protect dashboard
  if (!token) {
    window.location = "/";
  }

  // 📥 Load tasks
  const loadTasks = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/v1/tasks",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setTasks(res.data);
  };

  // ➕ Add task
  const addTask = async () => {
    if (!title.trim()) return;

    await axios.post(
      "http://localhost:5000/api/v1/tasks",
      { title },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setTitle("");
    loadTasks();
  };

  // ❌ Delete task
  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/v1/tasks/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    loadTasks();
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="card">
      <h2>Dashboard</h2>

      <input
        placeholder="New task"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task._id} className="task-item">
            <span>{task.title}</span>
            <button
              className="delete-btn"
              onClick={() => deleteTask(task._id)}
              title="Delete task"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}
