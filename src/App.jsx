
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');

  // Load saved tasks from LocalStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');

      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  const [editId, setEditId] = useState(null);

  // Save tasks whenever the task list changes
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (task.trim() === '') return;

    if (editId !== null) {
      setTasks(tasks.map(item =>
        item.id === editId
          ? { ...item, text: task.trim() }
          : item
      ));

      setEditId(null);
    } else {
      const newTask = {
        id: crypto.randomUUID(),
        text: task.trim(),
        completed: false
      };

      setTasks([...tasks, newTask]);
    }

    setTask('');
  }

  function deleteTask(id) {
    setTasks(tasks.filter(item => item.id !== id));

    if (editId === id) {
      setEditId(null);
      setTask('');
    }
  }

  function editTask(item) {
    setTask(item.text);
    setEditId(item.id);
  }

  function completeTask(id) {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ));
  }

  const total = tasks.length;

  const completed = tasks.filter(
    item => item.completed
  ).length;

  const pending = total - completed;

  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return (
    <main className="container">

      <header className="header">
        <h1>Task Manager</h1>
        <p>Plan. Organize. Achieve.</p>
      </header>

      <section className="stats">

        <div className="stat-card total">
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card completed">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card pending">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>

      </section>

      <section className="progress-section">

        <div className="progress-info">
          <span>Your Progress</span>
          <span>{progress}%</span>
        </div>

        <div
          className="progress-bar"
          role="progressbar"
          aria-label="Task completion"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

      </section>

      <form
        className="task-form"
        onSubmit={(e) => {
          e.preventDefault();
          addTask();
        }}
      >

        <input
          className="task-input"
          type="text"
          placeholder="What needs to be done?"
          aria-label="Task name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button
          type="submit"
          className="add-btn"
          disabled={!task.trim()}
        >
          {editId !== null ? 'Update Task' : '+ Add Task'}
        </button>

      </form>

      <h2 className="section-title">My Tasks</h2>

      {tasks.length === 0 && (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Add your first task to get started!</p>
        </div>
      )}

      <ul className="task-list">

        {tasks.map(item => (
          <li className="task-item" key={item.id}>

            <input
              type="checkbox"
              className="task-checkbox"
              checked={item.completed}
              aria-label={`Complete ${item.text}`}
              onChange={() => completeTask(item.id)}
            />

            <div className="task-content">

              <span className={
                item.completed
                  ? 'task-text done'
                  : 'task-text'
              }>
                {item.text}
              </span>

              <small className={
                item.completed
                  ? 'status success'
                  : 'status waiting'
              }>
                {item.completed ? 'Completed' : 'Pending'}
              </small>

            </div>

            <div className="task-actions">

              <button
                className="edit-btn"
                onClick={() => editTask(item)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>

            </div>

          </li>
        ))}

      </ul>

      <footer className="footer">
        Built with React & JavaScript
      </footer>

    </main>
  );
}

export default App;
