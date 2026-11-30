import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Lock, Mail, ArrowRight, KeyRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Forgot password state
  const [resetMode, setResetMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetNotice, setResetNotice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError("");
    setLoading(true);
    try {
      await login(demoEmail, demoPass);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Demo login failed. Ensure backend & MongoDB are running.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setError("");
    setResetNotice("");
    try {
      const { data } = await api.post("/auth/forgot-password", { email: resetEmail });
      setResetNotice(
        data.demoResetCode
          ? `${data.message} Demo code: ${data.demoResetCode}`
          : data.message
      );
    } catch (err) {
      setError(err.response?.data?.message || "Could not request reset code.");
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/reset-password", {
        email: resetEmail,
        code: resetCode,
        newPassword,
      });
      setResetNotice(data.message);
      setResetMode(false);
    } catch (err) {
      setError(err.response?.data?.message || "Could not reset password.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md neon-card p-7 shadow-neon">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold text-white">
            {resetMode ? "Reset Your Password" : "Sign In to CodeArena"}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {resetMode
              ? "Generate a reset code and set a new password"
              : "Access your coding workspace, contests, and AI mentor"}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}
        {resetNotice && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
            {resetNotice}
          </div>
        )}

        {!resetMode ? (
          <>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-dark pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-dark pl-10"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setResetMode(true)}
                  className="text-xs text-sky-400 hover:text-sky-300"
                >
                  Forgot password?
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-gradient w-full py-2.5 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"} <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Accounts */}
            <div className="mt-6 pt-5 border-t border-[#1f2947]">
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2.5">
                Instant Demo Accounts
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => quickLogin("student@codearena.dev", "Student@123")}
                  className="p-2 rounded-xl bg-[#0a0f20] border border-[#232d4d] hover:border-purple-500/50 text-xs font-semibold text-purple-300 transition"
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => quickLogin("trainer@codearena.dev", "Trainer@123")}
                  className="p-2 rounded-xl bg-[#0a0f20] border border-[#232d4d] hover:border-sky-500/50 text-xs font-semibold text-sky-300 transition"
                >
                  Trainer
                </button>
                <button
                  type="button"
                  onClick={() => quickLogin("admin@codearena.dev", "Admin@123")}
                  className="p-2 rounded-xl bg-[#0a0f20] border border-[#232d4d] hover:border-amber-500/50 text-xs font-semibold text-amber-300 transition"
                >
                  Admin
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <form onSubmit={handleForgot} className="space-y-3">
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Account email"
                className="input-dark"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#161e38] hover:bg-[#1e294d] text-xs font-semibold text-sky-300 border border-[#273359]"
              >
                1. Generate Reset Code
              </button>
            </form>
            <form onSubmit={handleReset} className="space-y-3 pt-3 border-t border-[#1f2947]">
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  placeholder="6-digit reset code"
                  className="input-dark pl-10"
                />
              </div>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (min 6 chars)"
                className="input-dark"
              />
              <button type="submit" className="btn-gradient w-full py-2.5 text-sm">
                2. Reset Password
              </button>
            </form>
            <button
              type="button"
              onClick={() => setResetMode(false)}
              className="w-full text-xs text-slate-400 hover:text-white"
            >
              Back to Sign In
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          New to CodeArena?{" "}
          <Link to="/register" className="text-purple-400 font-semibold hover:text-purple-300">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
