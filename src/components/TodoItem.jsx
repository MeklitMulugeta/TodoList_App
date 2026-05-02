import Button from './Button'

const TodoItem = ({ todo, onToggle, onDelete }) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
    <div className="flex items-center gap-3 flex-1">
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }} />
      <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#9ca3af' : '#1f2937' }}>
        {todo.text}
      </span>
      <span style={{ fontSize: '0.75rem', fontWeight: '500', padding: '0.25rem 0.75rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', color: '#374151' }}>
        {todo.category}
      </span>
    </div>
    <Button variant="danger" onClick={() => onDelete(todo.id)} className="ml-3">Delete</Button>
  </div>
)
export default TodoItem