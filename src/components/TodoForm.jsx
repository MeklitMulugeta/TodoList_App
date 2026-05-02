import { useState } from 'react'
import Button from './Button'
import Card from './Card'

const TodoForm = ({ onAdd, categories }) => {
  const [text, setText] = useState('')
  const [category, setCategory] = useState(categories[0])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (trimmed === '') return
    onAdd(trimmed, category)
    setText('')
    setCategory(categories[0])
  }

  return (
    <div style={{ width: '100%' }}>
      <Card className="w-full">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Enter your task"
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{ flex: 1, padding: '0.5rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem' }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ padding: '0.5rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', background: 'white' }}
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <Button type="submit" variant="primary">+ Add Task</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
export default TodoForm