import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Layout } from "../components/Layout";
import { Lock, Mail, AlertCircle, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading, isError, error } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ email, password });
  };

  const handleAdminLogin = () => {
    login({ email: "admin@loyalty.dev", password: "admin1234" });
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto p-4 md:p-12 fade-in">
        <div className="card">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
            <p className="text-muted text-sm">
              Sign in to your loyalty account
            </p>
          </div>

          {isError && (
            <div
              className="bg-red-50 text-danger p-3 rounded-lg flex items-center gap-2 mb-6"
              style={{ background: "#fef2f2" }}
            >
              <AlertCircle size={18} />
              <span className="text-sm font-medium">
                {(error as Error).message}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-1.5 text-muted"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted">
                  <Mail size={18} />
                </div>
                <input
                  id="email"
                  type="email"
                  className="input-field"
                  style={{ paddingLeft: "2.5rem" }}
                  placeholder="johndoe@test.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-1.5 text-muted"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="input-field"
                  style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted hover:text-primary transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="grid gap-4 mt-2">
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>

              <div className="flex items-center gap-4 py-2">
                <div className="h-[1px] bg-slate-200 flex-1"></div>
                <span className="text-xs text-muted font-bold uppercase tracking-widest px-1">
                  OR
                </span>
                <div className="h-[1px] bg-slate-200 flex-1"></div>
              </div>

              <button
                type="button"
                className="btn btn-outline border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 w-full"
                onClick={handleAdminLogin}
                disabled={isLoading}
              >
                <ShieldCheck size={18} />
                Sign In As Admin
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-color text-center">
            <p className="text-sm text-muted mb-3">
              Looking for a test account?
            </p>
            <Link
              to="/test-accounts"
              target="_blank"
              className="btn btn-outline py-2 px-4 text-sm rounded-full"
            >
              View Valid Test Accounts
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};
