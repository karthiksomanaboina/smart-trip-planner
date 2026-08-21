import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Plane,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    password_confirm: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const updateField = (
    field: keyof typeof form,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent,
  ) => {
    event.preventDefault();

    if (
      form.password !== form.password_confirm
    ) {
      setError(
        "Passwords do not match.",
      );
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);

      await register(form);

      navigate("/");
    } catch (err: any) {
      console.error(err);

      const responseData =
        err?.response?.data;

      if (
        responseData &&
        typeof responseData === "object"
      ) {
        const firstError =
          Object.values(responseData)
            .flat()
            .find(
              (value) =>
                typeof value === "string",
            );

        setError(
          typeof firstError === "string"
            ? firstError
            : "Unable to create the account.",
        );
      } else {
        setError(
          "Unable to create the account.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.13),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,0.12),transparent_30%)]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
          >
            <Plane size={16} />
            SmartTrip
          </Link>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.055] p-8 shadow-2xl backdrop-blur-2xl sm:p-10">
            <div className="mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60">
                <Sparkles
                  size={13}
                  className="text-amber-300"
                />
                Start your journey
              </div>

              <h1 className="text-4xl font-semibold tracking-tight">
                Create account
              </h1>

              <p className="mt-3 text-sm leading-6 text-white/45">
                Create your SmartTrip account and
                start planning smarter trips.
              </p>
            </div>

            {error && (
              <div className="mb-5 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-white/60">
                    First name
                  </label>

                  <input
                    value={form.first_name}
                    onChange={(event) =>
                      updateField(
                        "first_name",
                        event.target.value,
                      )
                    }
                    required
                    placeholder="Rohith"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-amber-300/50"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/60">
                    Last name
                  </label>

                  <input
                    value={form.last_name}
                    onChange={(event) =>
                      updateField(
                        "last_name",
                        event.target.value,
                      )
                    }
                    required
                    placeholder="Merugu"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-amber-300/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Username
                </label>

                <input
                  value={form.username}
                  onChange={(event) =>
                    updateField(
                      "username",
                      event.target.value,
                    )
                  }
                  required
                  autoComplete="username"
                  placeholder="Choose a username"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-amber-300/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Email
                </label>

                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField(
                      "email",
                      event.target.value,
                    )
                  }
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-amber-300/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={form.password}
                    onChange={(event) =>
                      updateField(
                        "password",
                        event.target.value,
                      )
                    }
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 pr-12 text-sm outline-none transition placeholder:text-white/25 focus:border-amber-300/50"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (value) => !value,
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 transition hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Confirm password
                </label>

                <input
                  type="password"
                  value={
                    form.password_confirm
                  }
                  onChange={(event) =>
                    updateField(
                      "password_confirm",
                      event.target.value,
                    )
                  }
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-amber-300/50"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-300 px-5 py-4 font-medium text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Creating account..."
                  : "Create account"}

                {!isSubmitting && (
                  <ArrowRight size={18} />
                )}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-white/40">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-amber-300 transition hover:text-amber-200"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;