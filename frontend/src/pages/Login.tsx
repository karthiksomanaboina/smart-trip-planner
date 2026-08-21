import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setError("");

    const cleanUsername =
      username.trim();

    if (!cleanUsername) {
      setError("Please enter your username.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      await login(
        cleanUsername,
        password,
      );

      // Login succeeded.
      // AuthContext has already saved:
      // smarttrip_access_token
      // smarttrip_refresh_token

      navigate("/", {
        replace: true,
      });
    } catch (err: any) {
      console.error(
        "Login failed:",
        err,
      );

      const backendMessage =
        err?.response?.data?.detail;

      if (backendMessage) {
        setError(
          String(backendMessage),
        );
      } else if (
        err?.response?.status === 401
      ) {
        setError(
          "Invalid username or password.",
        );
      } else {
        setError(
          "Unable to sign in. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      {/* =========================================
          HEADER
      ========================================== */}

      <div className="px-8 py-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-lg font-medium text-white transition hover:text-white/70"
        >
          ✈️ SmartTrip
        </Link>
      </div>

      {/* =========================================
          LOGIN CONTAINER
      ========================================== */}

      <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-10">

        <div className="w-full max-w-xl rounded-[28px] border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl md:p-10">

          {/* Welcome badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60">
            <Sparkles
              size={16}
              className="text-amber-300"
            />

            Welcome back
          </div>

          {/* Heading */}

          <div className="mt-8">

            <h1 className="text-5xl font-semibold tracking-tight">
              Sign in
            </h1>

            <p className="mt-4 text-base leading-7 text-white/45">
              Continue planning your next
              unforgettable journey.
            </p>

          </div>

          {/* Error */}

          {error && (
            <div className="mt-8 rounded-2xl border border-red-400/20 bg-red-500/10 px-5 py-4 text-sm text-red-200">
              {error}
            </div>
          )}

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >

            {/* Username */}

            <div>

              <label
                htmlFor="username"
                className="mb-2 block text-sm text-white/60"
              >
                Username
              </label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(
                    event.target.value,
                  )
                }
                autoComplete="username"
                placeholder="Rohith"
                disabled={loading}
                className="w-full rounded-2xl border border-white/10 bg-[#111111] px-5 py-4 text-base text-white outline-none transition placeholder:text-white/25 focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
              />

            </div>

            {/* Password */}

            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm text-white/60"
              >
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(event) =>
                    setPassword(
                      event.target.value,
                    )
                  }
                  autoComplete="current-password"
                  placeholder="••••••••"
                  disabled={loading}
                  className="w-full rounded-2xl border border-white/10 bg-[#111111] px-5 py-4 pr-14 text-base text-white outline-none transition placeholder:text-white/25 focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (current) =>
                        !current,
                    )
                  }
                  disabled={loading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 transition hover:text-white disabled:opacity-40"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>

            {/* Submit */}

            <button
              type="submit"
              disabled={
                loading ||
                !username.trim() ||
                !password
              }
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-amber-300 px-6 py-4 text-lg font-medium text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Signing in..."
                : "Sign in"}

              {!loading && (
                <ArrowRight size={22} />
              )}
            </button>

          </form>

          {/* Register */}

          <div className="mt-8 text-center text-sm text-white/35">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-white/60 transition hover:text-amber-300"
            >
              Create one
            </Link>

          </div>

        </div>

      </section>
    </main>
  );
}