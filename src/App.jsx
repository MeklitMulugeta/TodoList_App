import { useReducer, useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import FilterBar from './components/FilterBar'
import Stats from './components/Stats'
import Section from './components/Section'

const todosReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, {
        id: Date.now() + Math.random(),
        text: action.payload.text,
        category: action.payload.category,
        completed: false,
      }]
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload.id)
    default:
      return state
  }
}

const initialTodos = []

const categories = ['personal', 'work related', 'entertainment', 'health']

function App() {
  const [todos, dispatch] = useReducer(todosReducer, initialTodos)
  const [statusFilter, setStatusFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const handleAddTodo = (text, category) => {
    dispatch({ type: 'ADD_TODO', payload: { text, category } })
  }
  const handleToggleTodo = (id) => dispatch({ type: 'TOGGLE_TODO', payload: { id } })
  const handleDeleteTodo = (id) => dispatch({ type: 'DELETE_TODO', payload: { id } })

  const filteredTodos = todos.filter(todo => {
    if (statusFilter === 'Active' && todo.completed) return false
    if (statusFilter === 'Completed' && !todo.completed) return false
    if (categoryFilter !== 'All' && todo.category !== categoryFilter) return false
    return true
  })

  const total = todos.length
  const completed = todos.filter(t => t.completed).length
  const active = total - completed
  const categoryBreakdown = categories.reduce((acc, cat) => {
    acc[cat] = todos.filter(t => t.category === cat).length
    return acc
  }, {})

  return (
    <div className="app-container">
      <h1 className="app-title">Personal To-Do List</h1>
      <Section title="Add New Task" titleAlign="center">
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%', maxWidth: '720px', margin: '0 auto' }}>
          <TodoForm onAdd={handleAddTodo} categories={categories} />
        </div>
      </Section>
      <Section title="Filters" titleAlign="center">
        <FilterBar
          categories={categories}
          selectedStatus={statusFilter}
          selectedCategory={categoryFilter}
          onStatusChange={setStatusFilter}
          onCategoryChange={setCategoryFilter}
        />
      </Section>
      <Section title="Your Tasks" titleAlign="center">
        <TodoList todos={filteredTodos} onToggle={handleToggleTodo} onDelete={handleDeleteTodo} />
      </Section>
      <Section title="Statistics" titleAlign="center">
        <Stats total={total} completed={completed} active={active} categoryBreakdown={categoryBreakdown} />
      </Section>
    </div>
  )
}

export default App