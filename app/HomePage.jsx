'use client'
import { useState, useEffect } from 'react'
import './HomePage.css'

export default function HomePage() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [darkMode, setDarkMode] = useState(false)

 useEffect(() => {
  const stored = localStorage.getItem('todos')
  try {
    const parsed = stored ? JSON.parse(stored) : []
    setTodos(Array.isArray(parsed) ? parsed : [])
  } catch {
    setTodos([])
  }

  const storedTheme = localStorage.getItem('theme')
  if (storedTheme === 'dark') setDarkMode(true)
}, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [todos, darkMode])

  const addTodo = () => {
    if (!input.trim()) return
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      createdAt: new Date().toLocaleString(),
    }
    setTodos([...todos, newTodo])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.completed
    if (filter === 'notdone') return !todo.completed
    return true
  })

  return (
    <main className={`container ${darkMode ? 'dark' : ''}`}>
      <header className="header">
        <h1 className="title">🌟 Todo List</h1>
        <button className="modeToggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>

      <div className="inputGroup">
        <input
          className="input"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button className="button" onClick={addTodo}>Add</button>
      </div>

      <div className="filterGroup">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
        <button onClick={() => setFilter('done')} className={filter === 'done' ? 'active' : ''}>Done</button>
        <button onClick={() => setFilter('notdone')} className={filter === 'notdone' ? 'active' : ''}>Not Done</button>
      </div>

      <ul className="todoList">
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <div className="todoText">
                <span>{todo.text}</span>
              <small>{todo.createdAt}</small>
            </div>
            <button
              className="deleteButton"
              onClick={(e) => {
                e.stopPropagation()
                deleteTodo(todo.id)
              }}
              >
              Delete
            </button>
          </li>
         ))}
      </ul>
    </main>
  )
}
