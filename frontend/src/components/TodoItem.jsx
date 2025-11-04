import { useState } from "react";
import { updateTodo, deleteTodo } from "../services/todoService";

function TodoItem({ todo, onEdit, onTodoChange }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    const result = await updateTodo(
      todo.id,
      todo.title,
      todo.description,
      !todo.is_done
    );
    setLoading(false);

    if (result.success) {
      onTodoChange();
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Yakin ingin menghapus todo ini?")) {
      setLoading(true);
      const result = await deleteTodo(todo.id);
      setLoading(false);

      if (result.success) {
        onTodoChange();
      }
    }
  };

  return (
    <div className="list-group-item">
      <div className="d-flex justify-content-between align-items-start">
        <div className="flex-grow-1">
          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={todo.is_done}
              onChange={handleToggle}
              disabled={loading}
            />
            <label className="form-check-label">
              <h6
                className={`mb-1 ${
                  todo.is_done ? "text-decoration-line-through text-muted" : ""
                }`}
              >
                {todo.title}
              </h6>
            </label>
          </div>
          <p
            className={`mb-1 ${
              todo.is_done ? "text-decoration-line-through text-muted" : ""
            }`}
          >
            {todo.description}
          </p>
          <small className="text-muted">
            {new Date(todo.createdAt).toLocaleDateString("id-ID")}
          </small>
        </div>
        <div className="ms-3">
          <button
            className="btn btn-sm btn-warning me-2"
            onClick={() => onEdit(todo)}
            disabled={loading}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "..." : "Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
