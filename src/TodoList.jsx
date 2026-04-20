import TodoItem from "./TodoItem.jsx";

function TodoList({
  todos,
  handleToggleTodo,
  handleDeleteTodo,
  handleStartEditing,
  handleSaveEdit,
  editingIndex,
  editingText,
  setEditingText,
}) {
  return (
    <ul className="todo-list">
      {todos.map((item, index) => (
        <TodoItem
          key={item.id}
          item={item}
          handleToggleTodo={handleToggleTodo}
          handleDeleteTodo={handleDeleteTodo}
          handleStartEditing={handleStartEditing}
          handleSaveEdit={handleSaveEdit}
          editingIndex={editingIndex}
          editingText={editingText}
          setEditingText={setEditingText}
        />
      ))}
    </ul>
  );
}

export default TodoList;