import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords don't match"); return; }
    try {
      await register({ first_name: form.first_name, last_name: form.last_name, email: form.email, password: form.password });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-surface px-4 py-16">
      <div className="w-full max-w-md auth-form">
        <div className="text-center mb-10">
          <Link to="/" className="text-3xl font-black tracking-[-0.08em] font-headline hover:scale-105 transition-transform duration-300 inline-block">ATELIER</Link>
          <p className="mt-3 text-on-surface-variant font-medium">Create your account to get started.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface-container-low rounded-3xl p-10 space-y-6 shadow-xl shadow-black/5">
          {error && (
            <div className="bg-error/10 text-error text-sm font-medium p-4 rounded-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">error</span> {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant">First Name</label>
              <input required value={form.first_name} onChange={set("first_name")} className="auth-input w-full bg-surface-container rounded-xl px-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant">Last Name</label>
              <input required value={form.last_name} onChange={set("last_name")} className="auth-input w-full bg-surface-container rounded-xl px-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface-variant">Email Address</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">mail</span>
              <input type="email" required value={form.email} onChange={set("email")} placeholder="you@example.com"
                className="auth-input w-full bg-surface-container rounded-xl pl-12 pr-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface-variant">Password</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">lock</span>
              <input type="password" required value={form.password} onChange={set("password")} placeholder="Min 8 characters"
                className="auth-input w-full bg-surface-container rounded-xl pl-12 pr-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface-variant">Confirm Password</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">lock</span>
              <input type="password" required value={form.confirm} onChange={set("confirm")} placeholder="••••••••"
                className="auth-input w-full bg-surface-container rounded-xl pl-12 pr-4 py-3.5 text-sm border-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <button type="submit" className="hero-btn w-full bg-gradient-to-r from-primary to-primary-container text-white font-bold py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 active:scale-95">
            Create Account
          </button>

          <p className="text-center text-sm text-on-surface-variant">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
