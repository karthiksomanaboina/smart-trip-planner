import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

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
}

export default function MyTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await api.get("/trips/");

        setTrips(response.data);
      } catch (err) {
        console.error("Failed to load trips:", err);

        setError("Failed to load trips.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Loading
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] p-10 text-white">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm tracking-[0.35em] text-blue-500">
            SMART TRIP PLANNER
          </p>

          <h1 className="mt-3 text-4xl font-semibold">
            My Trips
          </h1>

          <p className="mt-2 text-gray-400">
            Manage and view all your planned adventures.
          </p>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-10">
            <p className="text-gray-400">
              Loading your trips...
            </p>
          </div>

        </div>
      </main>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Error
  |--------------------------------------------------------------------------
  */

  if (error) {
    return (
      <main className="min-h-screen bg-[#080808] p-10 text-white">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm tracking-[0.35em] text-blue-500">
            SMART TRIP PLANNER
          </p>

          <h1 className="mt-3 text-4xl font-semibold">
            My Trips
          </h1>

          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-red-300">
            {error}
          </div>

        </div>
      </main>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Main Page
  |--------------------------------------------------------------------------
  */

  return (
    <main className="min-h-screen bg-[#080808] p-10 text-white">

      <div className="mx-auto max-w-6xl">

        {/* Header */}

        <p className="text-sm tracking-[0.35em] text-blue-500">
          SMART TRIP PLANNER
        </p>

        <h1 className="mt-3 text-4xl font-semibold">
          My Trips
        </h1>

        <p className="mt-2 text-gray-400">
          Manage and view all your planned adventures.
        </p>

        {/* No Trips */}

        {trips.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">

            <div className="text-5xl">
              ✈️
            </div>

            <h2 className="mt-4 text-2xl font-semibold">
              No trips yet
            </h2>

            <p className="mt-2 text-gray-400">
              Create your first trip and start planning
              your adventure.
            </p>

            <Link
              to="/create-trip"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500"
            >
              + Create Trip
            </Link>

          </div>
        ) : (

          /* Trips Grid */

          <div className="mt-10 grid gap-5 md:grid-cols-2">

            {trips.map((trip) => (

              /*
              |--------------------------------------------------------------------------
              | IMPORTANT
              |
              | Clicking this card opens:
              |
              | /trips/{trip.id}
              |
              | Example:
              | /trips/10
              |--------------------------------------------------------------------------
              */

              <Link
                key={trip.id}
                to={`/trips/${trip.id}`}
                className="block rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.05]"
              >

                {/* Top Section */}

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      {trip.title}
                    </h2>

                    <p className="mt-1 text-blue-400">
                      {trip.destination_name}
                    </p>

                  </div>

                  <span className="rounded-full border border-blue-500/40 px-3 py-1 text-xs text-blue-400">
                    {trip.status}
                  </span>

                </div>

                {/* Dates / Travelers / Budget */}

                <div className="mt-6 grid grid-cols-2 gap-5">

                  {/* Start Date */}

                  <div>

                    <p className="text-xs text-gray-500">
                      START DATE
                    </p>

                    <p className="mt-1">
                      {trip.start_date}
                    </p>

                  </div>

                  {/* End Date */}

                  <div>

                    <p className="text-xs text-gray-500">
                      END DATE
                    </p>

                    <p className="mt-1">
                      {trip.end_date}
                    </p>

                  </div>

                  {/* Travelers */}

                  <div>

                    <p className="text-xs text-gray-500">
                      TRAVELERS
                    </p>

                    <p className="mt-1">
                      {trip.travelers}
                    </p>

                  </div>

                  {/* Budget */}

                  <div>

                    <p className="text-xs text-gray-500">
                      BUDGET
                    </p>

                    <p className="mt-1">
                      ₹
                      {Number(trip.budget).toLocaleString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                </div>

                {/* Travel Information */}

                <div className="mt-6 flex flex-wrap gap-2">

                  <span className="rounded-lg bg-white/5 px-3 py-2 text-sm">
                    ✈️ {trip.travel_style}
                  </span>

                  <span className="rounded-lg bg-white/5 px-3 py-2 text-sm">
                    🚆 {trip.transportation}
                  </span>

                  <span className="rounded-lg bg-white/5 px-3 py-2 text-sm">
                    📅 {trip.duration_days} days
                  </span>

                </div>

                {/* Interests */}

                {trip.interests &&
                  trip.interests.length > 0 && (
                    <div className="mt-5">

                      <p className="mb-2 text-xs text-gray-500">
                        INTERESTS
                      </p>

                      <div className="flex flex-wrap gap-2">

                        {trip.interests.map(
                          (interest) => (
                            <span
                              key={interest}
                              className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400"
                            >
                              {interest}
                            </span>
                          )
                        )}

                      </div>

                    </div>
                  )}

                {/* Notes */}

                {trip.notes && (
                  <div className="mt-5 border-t border-white/10 pt-4">

                    <p className="text-sm text-gray-400">
                      {trip.notes}
                    </p>

                  </div>
                )}

                {/* Open Trip */}

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

                  <span className="text-sm text-gray-500">
                    Trip #{trip.id}
                  </span>

                  <span className="text-sm font-medium text-blue-400">
                    View Trip →
                  </span>

                </div>

              </Link>

            ))}

          </div>
        )}

      </div>

    </main>
  );
}