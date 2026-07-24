import TodoItem from "./TodoItem";

function TodoList({ todos, onDelete }) {
  return (
    <div className="todo-list">
      {todos.length === 0 && <p>Henüz görev yok!</p>}
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TodoList;
