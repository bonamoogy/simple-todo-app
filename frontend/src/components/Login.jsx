import { useState } from "react";
import { login } from "../services/authService";

function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await login(form.username, form.password);

    if (result.success) {
      onLoginSuccess(result.user);
      setForm({ username: "", password: "" });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="card shadow">
      <div className="card-body p-4">
        <h3 className="text-center mb-4">Login</h3>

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
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">
            Login
          </button>
          <p className="text-center mb-0">
            Belum punya akun?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={onSwitchToRegister}
            >
              Register
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
