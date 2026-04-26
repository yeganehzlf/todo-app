import TodoItem from "./TodoItem.jsx";

function TodoList({
  todos,
  handleToggleTodo,
  handleDeleteTodo,
  handleStartEditing,
  handleSaveEdit,
  editingId,
  editingText,
  setEditingText,
}) {
  return (
    <ul className="todo-list">
      {todos.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          handleToggleTodo={handleToggleTodo}
          handleDeleteTodo={handleDeleteTodo}
          handleStartEditing={handleStartEditing}
          handleSaveEdit={handleSaveEdit}
          editingId={editingId}
          editingText={editingText}
          setEditingText={setEditingText}
        />
      ))}
    </ul>
  );
}

export default TodoList;