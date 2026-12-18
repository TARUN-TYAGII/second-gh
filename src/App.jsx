import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Review pull request', done: true },
    { id: 2, title: 'Update documentation', done: false },
    { id: 3, title: 'Prepare deployment', done: false },
  ])
  const [newTask, setNewTask] = useState('')

  const addTask = (event) => {
    event.preventDefault()
    const title = newTask.trim()
    if (!title) return

    setTasks((current) => [
      ...current,
      { id: Date.now(), title, done: false },
    ])
    setNewTask('')
  }

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const completedCount = tasks.filter((task) => task.done).length

  return (
    <main className="app-shell">
      <header>
        <div className="brand">Taskflow</div>
        <div className="status"><span /> Local workspace</div>
      </header>

      <section className="workspace">
        <div className="intro">
          <p className="eyebrow">Today</p>
          <h1>Make progress<br />on what matters.</h1>
        </div>

        <div className="progress-card">
          <div>
            <p>Completed</p>
            <strong>{completedCount} / {tasks.length}</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-value"
              style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        <form className="task-form" onSubmit={addTask}>
          <input
            aria-label="New task"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Add a task..."
          />
          <button type="submit" aria-label="Add task">+</button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'done' : ''}>
              <button
                type="button"
                className="check"
                onClick={() => toggleTask(task.id)}
                aria-label={`${task.done ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`}
              >
                {task.done ? '✓' : ''}
              </button>
              <span>{task.title}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
