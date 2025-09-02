import React, { useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import AddTask from './components/AddTask'
import TaskList from './components/TaskList'

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (tasks.length === 0) {
      fetch('https://jsonplaceholder.typicode.com/todos?_limit=6')
        .then(res => res.json())
        .then(data => {
          const prepared = data.map(t => ({ id: t.id, title: t.title, completed: t.completed }))
          setTasks(prepared)
        })
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = useCallback((title) => {
    const newTask = { id: Date.now(), title, completed: false }
    setTasks(prev => [newTask, ...prev])
  }, [])

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [])

  const editTask = useCallback((id, title) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, title } : t))
  }, [])

  return (
    <div className="app">
      <Header />
      <main className="container">
        <AddTask onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
      </main>
    </div>
  )
}
