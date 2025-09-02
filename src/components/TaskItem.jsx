import React, { useState } from 'react'

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(task.title)

  const save = () => {
    const title = value.trim()
    if (!title) return
    onEdit(task.id, title)
    setEditing(false)
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />

      {!editing ? (
        <span className="title">{task.title}</span>
      ) : (
        <input className="edit-input" value={value} onChange={e => setValue(e.target.value)} />
      )}

      <div className="actions">
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn small">Edit</button>
        ) : (
          <button onClick={save} className="btn small">Save</button>
        )}
        <button onClick={() => onDelete(task.id)} className="btn small danger">Delete</button>
      </div>
    </li>
  )
}
