import TodoItem from './TodoItem'
import Card from './Card'

const TodoList = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return <Card className="text-center py-8">✨ No tasks to show. Add a new task above!</Card>
  }
  return (
    <div className="space-y-3">
      {todos.map(todo => <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />)}
    </div>
  )
}
export default TodoList