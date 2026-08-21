import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Save,
  Sparkles,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { updateCurrentUser } from "../services/auth";

function Profile() {
  const { user, refreshUser } = useAuth();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    bio: "",
    preferred_budget: "",
    preferred_travel_style: "budget",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) {
      return;
    }

    setForm({
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      email: user.email || "",
      phone: user.profile?.phone || "",
      bio: user.profile?.bio || "",
      preferred_budget:
        user.profile?.preferred_budget || "",
      preferred_travel_style:
        user.profile?.preferred_travel_style || "budget",
    });
  }, [user]);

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

    try {
      setIsSaving(true);
      setMessage("");

      await updateCurrentUser({
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        profile: {
          phone: form.phone,
          bio: form.bio,
          preferred_budget: form.preferred_budget,
          preferred_travel_style:
            form.preferred_travel_style,
        },
      } as any);

      await refreshUser();

      setMessage("Profile updated successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to update your profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-10 text-white lg:px-12">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.045] shadow-2xl backdrop-blur-2xl">
          <div className="border-b border-white/10 p-8 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60">
                  <Sparkles
                    size={13}
                    className="text-amber-300"
                  />
                  Your travel profile
                </div>

                <h1 className="text-4xl font-semibold tracking-tight">
                  Profile
                </h1>

                <p className="mt-3 text-white/45">
                  Personalize SmartTrip around the way you
                  like to travel.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <User size={28} className="text-amber-300" />
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 p-8 sm:grid-cols-2 sm:p-10">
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
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-amber-300/50"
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
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-amber-300/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Username
                </label>

                <input
                  value={user.username}
                  disabled
                  className="w-full cursor-not-allowed rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white/40 outline-none"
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
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-amber-300/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Phone
                </label>

                <input
                  value={form.phone}
                  onChange={(event) =>
                    updateField(
                      "phone",
                      event.target.value,
                    )
                  }
                  placeholder="+91 ..."
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-amber-300/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Preferred budget
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.preferred_budget}
                  onChange={(event) =>
                    updateField(
                      "preferred_budget",
                      event.target.value,
                    )
                  }
                  placeholder="25000"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-amber-300/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/60">
                  Travel style
                </label>

                <select
                  value={
                    form.preferred_travel_style
                  }
                  onChange={(event) =>
                    updateField(
                      "preferred_travel_style",
                      event.target.value,
                    )
                  }
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition focus:border-amber-300/50"
                >
                  <option value="budget">
                    Budget
                  </option>
                  <option value="adventure">
                    Adventure
                  </option>
                  <option value="relaxation">
                    Relaxation
                  </option>
                  <option value="luxury">
                    Luxury
                  </option>
                  <option value="family">
                    Family
                  </option>
                  <option value="solo">
                    Solo
                  </option>
                  <option value="backpacking">
                    Backpacking
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-white/60">
                  Bio
                </label>

                <textarea
                  value={form.bio}
                  onChange={(event) =>
                    updateField(
                      "bio",
                      event.target.value,
                    )
                  }
                  rows={5}
                  placeholder="Tell SmartTrip a little about the kind of traveler you are..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm outline-none transition focus:border-amber-300/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <p className="text-sm text-emerald-300">
                {message}
              </p>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-300 px-6 py-4 font-medium text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {isSaving
                  ? "Saving..."
                  : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Profile;