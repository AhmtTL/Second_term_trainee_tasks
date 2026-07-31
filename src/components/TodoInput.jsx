function TodoInput({ value, onChange, onAdd }) {
  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Yeni görev ekle..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={onAdd}>Ekle</button>
    </div>
  );
}

export default TodoInput;
