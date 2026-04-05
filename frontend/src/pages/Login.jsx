import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md auth-form">
        <div className="text-center mb-10">
          <Link to="/" className="text-3xl font-black tracking-[-0.08em] font-headline hover:scale-105 transition-transform duration-300 inline-block">ATELIER</Link>
          <p className="mt-3 text-on-surface-variant font-medium">Welcome back. Sign in to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface-container-low rounded-3xl p-10 space-y-6 shadow-xl shadow-black/5">
          {error && (
            <div className="bg-error/10 text-error text-sm font-medium p-4 rounded-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">error</span> {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface-variant">Email Address</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">mail</span>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="auth-input w-full bg-surface-container rounded-xl pl-12 pr-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface-variant">Password</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">lock</span>
              <input
                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="auth-input w-full bg-surface-container rounded-xl pl-12 pr-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary" />
              <span className="text-sm font-medium">Remember me</span>
            </label>
            <button type="button" className="text-sm font-bold text-primary hover:underline">Forgot password?</button>
          </div>

          <button type="submit" className="hero-btn w-full bg-gradient-to-r from-primary to-primary-container text-white font-bold py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 active:scale-95">
            Sign In
          </button>

          <p className="text-center text-sm text-on-surface-variant">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary font-bold hover:underline">Create one</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
