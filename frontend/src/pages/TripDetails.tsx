import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

interface Activity {
  id?: number;
  trip_day?: number;
  place?: number | null;
  place_name?: string | null;
  title?: string;
  description?: string;
  start_time?: string | null;
  end_time?: string | null;
  estimated_cost?: string | number;
  order?: number;
  notes?: string;
}

interface TripDay {
  id?: number;
  day_number?: number;
  date?: string;
  title?: string;
  description?: string;
  activities?: Activity[];
}

interface BudgetItem {
  id?: number;
  category?: string;
  description?: string;
  estimated_amount?: string | number;
  actual_amount?: string | number;
}

interface Trip {
  id: number;
  destination: number;
  destination_name: string;
  title: string;
  start_date: string;
  end_date: string;
  duration_days: number;
  travelers: number;
  budget: string;
  travel_style: string;
  transportation: string;
  interests: string[];
  status: string;
  ai_generated: boolean;
  notes: string;
  days: TripDay[];
  budget_items: BudgetItem[];
  created_at: string;
  updated_at: string;
}

interface EditForm {
  title: string;
  start_date: string;
  end_date: string;
  travelers: number;
  budget: string;
  travel_style: string;
  transportation: string;
  status: string;
  notes: string;
}

export default function TripDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [trip, setTrip] = useState<Trip | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState<EditForm>({
    title: "",
    start_date: "",
    end_date: "",
    travelers: 1,
    budget: "",
    travel_style: "budget",
    transportation: "other",
    status: "draft",
    notes: "",
  });

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/trips/${id}/`);

        setTrip(response.data);

        setForm({
          title: response.data.title,
          start_date: response.data.start_date,
          end_date: response.data.end_date,
          travelers: response.data.travelers,
          budget: response.data.budget,
          travel_style: response.data.travel_style,
          transportation: response.data.transportation,
          status: response.data.status,
          notes: response.data.notes || "",
        });
      } catch (err) {
        console.error("Failed to load trip:", err);
        setError("Failed to load trip details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTrip();
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "travelers"
          ? Number(value)
          : value,
    }));
  };

  const handleSave = async () => {
    if (!trip) return;

    try {
      setSaving(true);
      setError("");

      const response = await api.patch(
        `/trips/${trip.id}/`,
        {
          title: form.title,
          start_date: form.start_date,
          end_date: form.end_date,
          travelers: form.travelers,
          budget: form.budget,
          travel_style: form.travel_style,
          transportation: form.transportation,
          status: form.status,
          notes: form.notes,
        },
      );

      setTrip(response.data);
      setEditing(false);
    } catch (err: any) {
      console.error("Failed to update trip:", err);

      const message =
        err?.response?.data?.detail ||
        "Failed to update trip.";

      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!trip) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${trip.title}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(true);
      setError("");

      await api.delete(`/trips/${trip.id}/`);

      navigate("/my-trips");
    } catch (err: any) {
      console.error("Failed to delete trip:", err);

      const message =
        err?.response?.data?.detail ||
        "Failed to delete trip.";

      setError(message);
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] p-10 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm tracking-[0.35em] text-blue-500">
            SMART TRIP PLANNER
          </p>

          <h1 className="mt-3 text-4xl font-semibold">
            Trip Details
          </h1>

          <p className="mt-6 text-gray-400">
            Loading trip...
          </p>
        </div>
      </main>
    );
  }

  if (error && !trip) {
    return (
      <main className="min-h-screen bg-[#080808] p-10 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-semibold">
            Trip Details
          </h1>

          <div className="mt-8 rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-300">
            {error}
          </div>

          <button
            onClick={() => navigate("/my-trips")}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-medium hover:bg-blue-500"
          >
            ← Back to My Trips
          </button>
        </div>
      </main>
    );
  }

  if (!trip) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#080808] p-10 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Back */}
        <Link
          to="/my-trips"
          className="text-sm text-gray-400 transition hover:text-blue-400"
        >
          ← Back to My Trips
        </Link>

        {/* Header */}
        <div className="mt-8 flex flex-col justify-between gap-5 md:flex-row md:items-start">

          <div>
            <p className="text-sm tracking-[0.35em] text-blue-500">
              SMART TRIP PLANNER
            </p>

            {!editing ? (
              <>
                <h1 className="mt-3 text-5xl font-semibold">
                  {trip.title}
                </h1>

                <p className="mt-2 text-xl text-blue-400">
                  {trip.destination_name}
                </p>
              </>
            ) : (
              <div className="mt-4">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-3xl font-semibold outline-none focus:border-blue-500"
                />

                <p className="mt-2 text-xl text-blue-400">
                  {trip.destination_name}
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3">

            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="rounded-xl border border-blue-500/40 bg-blue-500/10 px-5 py-3 text-blue-400 transition hover:bg-blue-500 hover:text-white"
              >
                ✏️ Edit
              </button>
            )}

            <button
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-3 text-red-400 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "🗑️ Delete"}
            </button>

            <span className="h-fit rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              {trip.status}
            </span>

          </div>
        </div>

        {/* Edit form */}
        {editing && (
          <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/[0.03] p-6">

            <h2 className="text-2xl font-semibold">
              Edit Trip
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              {/* Start */}
              <div>
                <label className="text-sm text-gray-400">
                  Start Date
                </label>

                <input
                  type="date"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* End */}
              <div>
                <label className="text-sm text-gray-400">
                  End Date
                </label>

                <input
                  type="date"
                  name="end_date"
                  value={form.end_date}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Travelers */}
              <div>
                <label className="text-sm text-gray-400">
                  Travelers
                </label>

                <input
                  type="number"
                  min="1"
                  name="travelers"
                  value={form.travelers}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Budget */}
              <div>
                <label className="text-sm text-gray-400">
                  Budget
                </label>

                <input
                  type="number"
                  min="0"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Style */}
              <div>
                <label className="text-sm text-gray-400">
                  Travel Style
                </label>

                <select
                  name="travel_style"
                  value={form.travel_style}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  <option value="budget">Budget</option>
                  <option value="adventure">Adventure</option>
                  <option value="relaxation">
                    Relaxation
                  </option>
                  <option value="luxury">Luxury</option>
                  <option value="family">Family</option>
                  <option value="solo">Solo</option>
                  <option value="backpacking">
                    Backpacking
                  </option>
                </select>
              </div>

              {/* Transportation */}
              <div>
                <label className="text-sm text-gray-400">
                  Transportation
                </label>

                <select
                  name="transportation"
                  value={form.transportation}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  <option value="flight">Flight</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="car">Car</option>
                  <option value="bike">Bike</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="text-sm text-gray-400">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="planned">Planned</option>
                  <option value="completed">
                    Completed
                  </option>
                  <option value="cancelled">
                    Cancelled
                  </option>
                </select>
              </div>

              {/* Notes */}
              <div className="md:col-span-2">
                <label className="text-sm text-gray-400">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={4}
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

            </div>

            {/* Edit actions */}
            <div className="mt-6 flex gap-3">

              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                onClick={() => setEditing(false)}
                disabled={saving}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium transition hover:bg-white/10"
              >
                Cancel
              </button>

            </div>

          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* Trip information */}
        {!editing && (
          <>
            <div className="mt-10 grid gap-5 md:grid-cols-2">

              {/* Dates */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs text-gray-500">
                  TRAVEL DATES
                </p>

                <div className="mt-4 grid grid-cols-2 gap-5">

                  <div>
                    <p className="text-sm text-gray-400">
                      Start Date
                    </p>

                    <p className="mt-1 text-lg">
                      {trip.start_date}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      End Date
                    </p>

                    <p className="mt-1 text-lg">
                      {trip.end_date}
                    </p>
                  </div>

                </div>

                <div className="mt-5 rounded-xl bg-white/5 p-4">
                  <p className="text-sm text-gray-400">
                    Duration
                  </p>

                  <p className="mt-1 text-lg">
                    📅 {trip.duration_days} days
                  </p>
                </div>
              </div>

              {/* Budget */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs text-gray-500">
                  BUDGET & TRAVEL
                </p>

                <div className="mt-4 grid grid-cols-2 gap-5">

                  <div>
                    <p className="text-sm text-gray-400">
                      Budget
                    </p>

                    <p className="mt-1 text-lg">
                      ₹
                      {Number(
                        trip.budget,
                      ).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Travelers
                    </p>

                    <p className="mt-1 text-lg">
                      👤 {trip.travelers}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Travel Style
                    </p>

                    <p className="mt-1 capitalize">
                      {trip.travel_style}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Transportation
                    </p>

                    <p className="mt-1 capitalize">
                      {trip.transportation}
                    </p>
                  </div>

                </div>
              </div>

            </div>

            {/* Interests */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

              <p className="text-xs text-gray-500">
                INTERESTS
              </p>

              {trip.interests.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {trip.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-gray-400">
                  No interests selected.
                </p>
              )}

            </div>

            {/* Notes */}
            {trip.notes && (
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

                <p className="text-xs text-gray-500">
                  NOTES
                </p>

                <p className="mt-4 leading-7 text-gray-300">
                  {trip.notes}
                </p>

              </div>
            )}

            {/* Itinerary */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <p className="text-xs text-gray-500">
                ITINERARY
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
                Your Trip Plan
            </h2>

            {trip.days && trip.days.length > 0 ? (
                <div className="mt-6 space-y-5">

                {trip.days.map((day, index) => (
                    <div
                    key={day.id ?? index}
                    className="rounded-2xl border border-white/10 bg-black/20 p-5"
                    >

                    {/* Day Header */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                        <p className="text-sm font-medium text-blue-400">
                            DAY {day.day_number ?? index + 1}
                        </p>

                        <h3 className="mt-1 text-xl font-semibold">
                            {day.title || `Day ${day.day_number ?? index + 1}`}
                        </h3>
                        </div>

                        {day.date && (
                        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-gray-400">
                            📅 {day.date}
                        </span>
                        )}

                    </div>

                    {/* Day Description */}
                    {day.description && (
                        <p className="mt-4 leading-6 text-gray-400">
                        {day.description}
                        </p>
                    )}

                    {/* Activities */}
                    {day.activities && day.activities.length > 0 ? (
                        <div className="mt-5 space-y-3">

                        {day.activities.map((activity, activityIndex) => (
                            <div
                            key={activity.id ?? activityIndex}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                            >

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                                <div className="flex gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-lg">
                                    📍
                                </div>

                                <div>
                                    <h4 className="font-semibold">
                                    {activity.title}
                                    </h4>

                                    {activity.place_name && (
                                    <p className="mt-1 text-sm text-blue-400">
                                        {activity.place_name}
                                    </p>
                                    )}
                                </div>

                                </div>

                                {activity.estimated_cost !== undefined && (
                                <p className="font-medium text-green-400">
                                    ₹
                                    {Number(
                                    activity.estimated_cost
                                    ).toLocaleString("en-IN")}
                                </p>
                                )}

                            </div>

                            {/* Activity description */}
                            {activity.description && (
                                <p className="mt-3 text-sm leading-6 text-gray-400">
                                {activity.description}
                                </p>
                            )}

                            {/* Time */}
                            {(activity.start_time || activity.end_time) && (
                                <div className="mt-4 flex flex-wrap gap-2">

                                {activity.start_time && (
                                    <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300">
                                    🕘 {activity.start_time}
                                    </span>
                                )}

                                {activity.end_time && (
                                    <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300">
                                    🕚 {activity.end_time}
                                    </span>
                                )}

                                </div>
                            )}

                            {/* Notes */}
                            {activity.notes && (
                                <div className="mt-4 border-t border-white/10 pt-3">
                                <p className="text-xs text-gray-500">
                                    NOTES
                                </p>

                                <p className="mt-1 text-sm text-gray-400">
                                    {activity.notes}
                                </p>
                                </div>
                            )}

                            </div>
                        ))}

                        </div>
                    ) : (
                        <div className="mt-5 rounded-xl border border-dashed border-white/10 p-5 text-center">
                        <p className="text-sm text-gray-500">
                            No activities planned for this day.
                        </p>
                        </div>
                    )}

                    </div>
                ))}

                </div>
            ) : (
                <div className="mt-6 rounded-xl border border-dashed border-white/10 p-8 text-center">

                <p className="text-gray-400">
                    No itinerary has been created yet.
                </p>

                <button
                    className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium transition hover:bg-blue-500"
                >
                    ✨ Generate AI Itinerary
                </button>

                </div>
            )}

            </div>

            {/* Budget items */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

              <p className="text-xs text-gray-500">
                BUDGET BREAKDOWN
              </p>

              {trip.budget_items &&
              trip.budget_items.length > 0 ? (
                <div className="mt-5 space-y-3">

                  {trip.budget_items.map(
                    (item, index) => (
                      <div
                        key={
                          item.id ??
                          index
                        }
                        className="flex items-center justify-between rounded-xl bg-white/5 p-4"
                      >
                        <div>

                          <p className="font-medium">
                            {item.description ||
                              item.category}
                          </p>

                          {item.category && (
                            <p className="mt-1 text-xs capitalize text-gray-500">
                              {item.category}
                            </p>
                          )}

                        </div>

                        <p className="font-medium">
                          ₹
                          {Number(
                            item.actual_amount ??
                              item.estimated_amount ??
                              0,
                          ).toLocaleString(
                            "en-IN",
                          )}
                        </p>
                      </div>
                    ),
                  )}

                </div>
              ) : (
                <p className="mt-4 text-gray-400">
                  No budget items added yet.
                </p>
              )}

            </div>
          </>
        )}

      </div>
    </main>
  );
}