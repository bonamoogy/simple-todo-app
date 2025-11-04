import { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import { getTodos } from "../services/todoService";

function TodoDashboard({ user, onLogout }) {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    setLoading(true);
    setError("");
    const result = await getTodos();
    setLoading(false);

    if (result.success) {
      setTodos(result.data);
    } else {
      setError(result.message);
    }
  };

  const handleTodoChange = () => {
    loadTodos();
    setEditingTodo(null);
  };

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">Todo App</span>
          <div className="d-flex align-items-center text-white">
            <span className="me-3">Hi, Welcome Back</span>
            <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        {error && (
          <div
            className="alert alert-danger alert-dismissible fade show"
            role="alert"
          >
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError("")}
            ></button>
          </div>
        )}

        <div className="row">
          <div className="col-md-4 mb-4">
            <TodoForm
              user={user}
              editingTodo={editingTodo}
              onTodoChange={handleTodoChange}
              onCancelEdit={() => setEditingTodo(null)}
            />
          </div>

          <div className="col-md-8">
            <TodoList
              todos={todos}
              loading={loading}
              onEdit={setEditingTodo}
              onTodoChange={handleTodoChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoDashboard;
