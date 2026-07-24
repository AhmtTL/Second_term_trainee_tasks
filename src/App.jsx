import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Clock from "./components/Clock";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (inputValue.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: inputValue }]);
    setInputValue("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="container">
      <Clock />
      <h1>📝 Yapılacaklar Listesi</h1>
      <TodoInput
        value={inputValue}
        onChange={setInputValue}
        onAdd={handleAdd}
      />
      <TodoList todos={todos} onDelete={handleDelete} />
    </div>
  );
}

export default App;
