import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/map" replace />;
  }

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form);
      navigate("/map");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div className="space-y-6 animate-rise">
          <p className="uppercase tracking-[0.35em] text-xs text-ink/60">GeoVault</p>
          <h1 className="font-display text-5xl leading-tight">
            Map the places that matter, safely.
          </h1>
          <p className="text-lg text-ink/70">
            Sign in to keep your personal location history locked and organized.
          </p>
        </div>
        <div className="card-glow rounded-3xl p-8 animate-rise">
          <h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-xl border border-ink/20 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ember/60"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className="mt-1 w-full rounded-xl border border-ink/20 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ember/60"
                required
              />
            </div>
            {error && <p className="text-sm text-ember">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-ink text-sand py-2 font-semibold hover:bg-ink/90 transition"
              disabled={submitting}
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="text-sm mt-4 text-ink/70">
            No account yet?{" "}
            <Link className="text-ember font-semibold" to="/register">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
