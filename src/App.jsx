import { useEffect, useMemo, useState } from 'react'
import { Check, Circle, Edit3, Plus, Trash2, X } from 'lucide-react'
import './App.css'

const STORAGE_KEY = 'focus-todo-tasks'

const starterTasks = [
  {
    id: crypto.randomUUID(),
    text: 'Welcome! Add your first task.',
    completed: false,
  },
]

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : starterTasks
    } catch {
      return starterTasks
    }
  })

  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const counts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length
    return {
      all: tasks.length,
      active: tasks.length - completed,
      completed,
    }
  }, [tasks])

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed)
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [tasks, filter])

  function addTask(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    setTasks((current) => [
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
      },
      ...current,
    ])
    setInput('')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
    if (editingId === id) cancelEdit()
  }

  function startEdit(task) {
    setEditingId(task.id)
    setEditingText(task.text)
  }

  function saveEdit(id) {
    const text = editingText.trim()
    if (!text) {
      deleteTask(id)
      return
    }

    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, text } : task)),
    )
    cancelEdit()
  }

  function cancelEdit() {
    setEditingId(null)
    setEditingText('')
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed))
  }

  return (
    <main className="page">
      <section className="app-card">
        <header className="hero">
          <div>
            <p className="eyebrow">FOCUS • PLAN • FINISH</p>
            <h1>My To-Do List</h1>
            <p className="subtitle">Keep your day organized, one task at a time.</p>
          </div>
          <div className="progress-badge" aria-label={`${counts.completed} tasks completed`}>
            <strong>{counts.completed}</strong>
            <span>done</span>
          </div>
        </header>

        <form className="task-form" onSubmit={addTask}>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="What needs to be done?"
            aria-label="New task"
          />
          <button className="add-button" type="submit" aria-label="Add task">
            <Plus size={20} />
            <span>Add task</span>
          </button>
        </form>

        <div className="toolbar">
          <div className="filters" role="tablist" aria-label="Task filters">
            {[
              ['all', `All ${counts.all}`],
              ['active', `Active ${counts.active}`],
              ['completed', `Completed ${counts.completed}`],
            ].map(([value, label]) => (
              <button
                key={value}
                className={filter === value ? 'filter active' : 'filter'}
                onClick={() => setFilter(value)}
                type="button"
                role="tab"
                aria-selected={filter === value}
              >
                {label}
              </button>
            ))}
          </div>

          {counts.completed > 0 && (
            <button className="clear-button" type="button" onClick={clearCompleted}>
              Clear completed
            </button>
          )}
        </div>

        <div className="task-list">
          {visibleTasks.length === 0 ? (
            <div className="empty-state">
              <span>🎯</span>
              <h2>Nothing here yet</h2>
              <p>{filter === 'completed' ? 'Complete a task and it will appear here.' : 'Add a task above to get started.'}</p>
            </div>
          ) : (
            visibleTasks.map((task) => (
              <article className={task.completed ? 'task completed' : 'task'} key={task.id}>
                <button
                  className="check-button"
                  onClick={() => toggleTask(task.id)}
                  type="button"
                  aria-label={task.completed ? 'Mark as active' : 'Mark as completed'}
                >
                  {task.completed ? <Check size={18} /> : <Circle size={18} />}
                </button>

                {editingId === task.id ? (
                  <input
                    className="edit-input"
                    value={editingText}
                    onChange={(event) => setEditingText(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') saveEdit(task.id)
                      if (event.key === 'Escape') cancelEdit()
                    }}
                    autoFocus
                    aria-label="Edit task"
                  />
                ) : (
                  <span className="task-text">{task.text}</span>
                )}

                <div className="task-actions">
                  {editingId === task.id ? (
                    <button className="icon-button save" onClick={() => saveEdit(task.id)} type="button" aria-label="Save task">
                      <Check size={17} />
                    </button>
                  ) : (
                    <button className="icon-button" onClick={() => startEdit(task)} type="button" aria-label="Edit task">
                      <Edit3 size={17} />
                    </button>
                  )}

                  {editingId === task.id ? (
                    <button className="icon-button" onClick={cancelEdit} type="button" aria-label="Cancel edit">
                      <X size={17} />
                    </button>
                  ) : (
                    <button className="icon-button danger" onClick={() => deleteTask(task.id)} type="button" aria-label="Delete task">
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        <footer className="footer">
          <span>{counts.active} {counts.active === 1 ? 'task' : 'tasks'} left</span>
          <span>Saved automatically in your browser</span>
        </footer>
      </section>
    </main>
  )
}

export default App
