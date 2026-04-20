import { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./TodoForm.jsx";
import TodoList from "./TodoList.jsx";

function MyTodoApp() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return [];
  });

  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const completedCount = todos.filter((item) => item.completed).length;
  const activeCount = todos.length - completedCount;
  const totalCount = todos.length;

  const handleAddTodo = () => {
    if (todo.trim() === "") {
      alert("Please enter a todo");
      return;
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: todo,
        completed: false,
      },
    ]);

    setTodo("");
  };

  const handleDeleteTodo = (idToDelete) => {
    const updatedTodos = todos.filter((item) => item.id !== idToDelete);
    setTodos(updatedTodos);
  };

  const handleToggleTodo = (idToToggle) => {
    const updatedTodos = todos.map((item) => {
      if (item.id === idToToggle) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setTodos(updatedTodos);
  };

  const handleStartEditing = (idToEdit) => {
    const todoToEdit = todos.find((item) => item.id === idToEdit);
    setEditingId(idToEdit);
    setEditingText(todoToEdit.text);
  };

  const handleSaveEdit = () => {
    if (editingText.trim() === "") {
      alert("Please enter a todo");
      return;
    }

    const updatedTodos = todos.map((item) => {
      if (item.id === editingId) {
        return {
          ...item,
          text: editingText,
        };
      }
      return item;
    });

    setTodos(updatedTodos);
    setEditingId(null);
    setEditingText("");
  };

  const handleClearCompleted = () => {
    const activeTodos = todos.filter((item) => !item.completed);
    setTodos(activeTodos);
  };

  const filteredTodos = todos.filter((item) => {
    if (filter === "all") return true;
    if (filter === "completed") return item.completed;
    if (filter === "active") return !item.completed;
    return true;
  });

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );
        const data = await response.json();

        const transformedTodos = data.map((item) => ({
          id: item.id,
          text: item.title,
          completed: item.completed,
        }));

        setTodos(transformedTodos);
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    };

    if (todos.length === 0) {
      fetchTodos();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="app">
      <h1>Todo App</h1>

      <TodoForm todo={todo} setTodo={setTodo} handleAddTodo={handleAddTodo} />

      <TodoList
        todos={filteredTodos}
        handleToggleTodo={handleToggleTodo}
        handleDeleteTodo={handleDeleteTodo}
        handleStartEditing={handleStartEditing}
        handleSaveEdit={handleSaveEdit}
        editingId={editingId}
        editingText={editingText}
        setEditingText={setEditingText}
      />

      <div className="counter">
        <span>Total: {totalCount}</span>
        <span>Completed: {completedCount}</span>
        <span>Active: {activeCount}</span>
      </div>

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button onClick={handleClearCompleted}>Clear Completed</button>
      </div>
    </div>
  );
}

export default MyTodoApp;