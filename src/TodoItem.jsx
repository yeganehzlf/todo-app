function TodoItem({
  item,
  handleToggleTodo,
  handleDeleteTodo,
  handleStartEditing,
  handleSaveEdit,
  editingId,
  editingText,
  setEditingText,
}) {
  const isEditing = editingId === item.id;

  return (
    <li className={`todo-item ${item.completed ? "completed" : ""}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
          />
          <button onClick={handleSaveEdit}>Save</button>
        </>
      ) : (
        <>
          <span
            className="todo-text"
            onClick={() => handleToggleTodo(item.id)}
          >
            {item.text}
          </span>

          <button
            className="delete-btn"
            onClick={() => handleDeleteTodo(item.id)}
          >
            Delete
          </button>

          <button onClick={() => handleStartEditing(item.id)}>
            Edit
          </button>
        </>
      )}
    </li>
  );
}

export default TodoItem;