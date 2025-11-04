import { useState } from "react";
import { register } from "../services/authService";

function Register({ onSwitchToLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await register(form.username, form.password);

    setLoading(false);

    if (result.success) {
      alert("Registrasi berhasil! Silakan login.");
      setForm({ username: "", password: "" });
      onSwitchToLogin();
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="card shadow">
      <div className="card-body p-4">
        <h3 className="text-center mb-4">Register</h3>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              disabled={loading}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            className="btn btn-success w-100 mb-3"
            disabled={loading}
          >
            {loading ? "Loading..." : "Register"}
          </button>
          <p className="text-center mb-0">
            Sudah punya akun?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={onSwitchToLogin}
              disabled={loading}
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
