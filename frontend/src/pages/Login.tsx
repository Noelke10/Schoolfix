import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

type LoginLocationState = {
  reason?: "missing_profile" | "sign_in_required";
};

function Login() {
  const { currentUser, isAuthReady, profileError, signIn } = useAuth();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const locationState = location.state as LoginLocationState | null;

  const redirectMessage =
    locationState?.reason === "missing_profile"
      ? "Your session could not be linked to a SchoolFix profile. Sign in again or contact your administrator."
      : null;

  if (isAuthReady && currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    if (!email.trim() || !password) {
      setFormError("Enter your email and password.");

      return;
    }

    setIsSubmitting(true);

    const result = await signIn(email, password);

    setIsSubmitting(false);

    if (result.error) {
      setFormError(result.error);
    }
  }

  const bannerMessage =
    formError ?? redirectMessage ?? (isAuthReady ? profileError : null);

  return (
    <main className="flex min-h-screen flex-col bg-slate-100">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div>
          <p className="text-xl font-bold text-slate-900">SchoolFix</p>
          <p className="text-sm text-slate-500">Facilities Operations</p>
        </div>
      </header>

      <section className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>

            <p className="mt-2 text-sm text-slate-600">
              Sign in to manage facilities operations for your campus.
            </p>
          </div>

          {bannerMessage && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {bannerMessage}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-blue-600 focus:ring-2"
                placeholder="you@school.org"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-blue-600 focus:ring-2"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !isAuthReady}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Need access? Ask your facilities director to invite you to SchoolFix.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;