import { useState, useEffect } from "react";
import { createTodo, updateTodo } from "../services/todoService";

function TodoForm({ editingTodo, onTodoChange, onCancelEdit }) {
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setForm({
        title: editingTodo.title,
        description: editingTodo.description,
      });
    } else {
      setForm({ title: "", description: "" });
    }
  }, [editingTodo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    let result;
    if (editingTodo) {
      result = await updateTodo(
        editingTodo.id,
        form.title,
        form.description,
        editingTodo.is_done
      );
    } else {
      result = await createTodo(form.title, form.description);
    }

    setLoading(false);

    if (result.success) {
      setForm({ title: "", description: "" });
      onTodoChange();
    } else {
      setError(result.message);
    }
  };

  const handleCancel = () => {
    setForm({ title: "", description: "" });
    setError("");
    onCancelEdit();
  };

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">{editingTodo ? "Edit Todo" : "Tambah Todo"}</h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              disabled={loading}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
              disabled={loading}
            ></textarea>
          </div>
          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Loading..." : editingTodo ? "Update" : "Tambah"}
            </button>
            {editingTodo && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;
