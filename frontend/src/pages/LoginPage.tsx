import { getApiErrorMessage } from "../utilities/api-error";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trophy, Eye, EyeOff } from "lucide-react";
import { loginUser } from "../api/auth.api";
import { useAuth } from "../context/auth-context";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser({ email, password });
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err: unknown) {
      setError(
        getApiErrorMessage(err, "Login failed. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Trophy className="w-6 h-6 text-indigo-400" />
          <span className="font-mono text-lg font-semibold text-white">
            CP Tracker
          </span>
        </div>

        <div className="bg-[#12121A] border border-[#2D2D3F] rounded-xl p-8">
          <h1 className="font-mono text-xl font-semibold text-white mb-1">
            Welcome back
          </h1>
          <p className="font-mono text-sm text-slate-400 mb-6">
            Sign in to your account
          </p>
          {error && (
            <div role="alert" className="mb-4 px-3 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-mono">
              {error}
            </div>
          )}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block font-mono text-xs text-slate-400 mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@gmail.com"
                required
                className="w-full bg-[#0A0A0F] border border-[#2D2D3F] rounded-lg px-3 py-2.5 text-sm font-mono text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block font-mono text-xs text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  id="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="password"
                  required
                  className="w-full bg-[#0A0A0F] border border-[#2D2D3F] rounded-lg px-3 py-2.5 pr-10 text-sm font-mono text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono text-sm font-medium py-2.5 rounded-lg transition-colors"
            >
              {loading ? "Signing in...." : "Sign in"}
            </button>
          </form>

          <p className="text-center font-mono text-sm text-slate-400 mt-6">
            No account?{" "}
            <Link
              to="/register"
              className="text-indigo-400 hover:text-indigo-300 transiton-colors"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;