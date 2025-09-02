import React, { useState } from 'react'

export default function AddTask({ onAdd }){
  const [value, setValue] = useState('')
  const submit = e => {
    e.preventDefault()
    const title = value.trim()
    if (!title) return
    onAdd(title)
    setValue('')
  }
  return (
    <form onSubmit={submit} className="add-task">
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Add a new task..."
        className="input"
      />
      <button type="submit" className="btn">Add</button>
    </form>
  )
}
