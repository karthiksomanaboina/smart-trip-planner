import { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock,
  Globe,
  MapPin,
  Search,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../services/api";

interface Place {
  id: number;
  destination: number;
  destination_name: string;
  name: string;
  category: string;
  category_display: string;
  description: string;
  address: string;
  latitude: string | null;
  longitude: string | null;
  image: string | null;
  rating: string;
  price_level: number;
  opening_time: string | null;
  closing_time: string | null;
  phone: string;
  website: string | null;

  best_time_to_visit: string;
  estimated_duration_minutes: number | null;
  entry_fee: string | null;
  activities: string[];
  tags: string[];
  facilities: string[];
}

function Explore() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async (
    searchValue = "",
    categoryValue = "",
  ) => {
    try {
      setLoading(true);
      setError("");

      const params: Record<string, string> = {};

      if (searchValue) {
        params.search = searchValue;
      }

      if (categoryValue) {
        params.category = categoryValue;
      }

      const response = await api.get<Place[]>(
        "/places/",
        { params },
      );

      setPlaces(response.data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load places. Make sure the Django server is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    fetchPlaces(
      search.trim(),
      category,
    );
  };

  const handleCategoryChange = (
    value: string,
  ) => {
    setCategory(value);

    fetchPlaces(
      search.trim(),
      value,
    );
  };

  const formatDuration = (
    minutes: number | null,
  ) => {
    if (!minutes) {
      return "Flexible";
    }

    const hours = Math.floor(
      minutes / 60,
    );

    const remaining = minutes % 60;

    if (hours === 0) {
      return `${minutes} min`;
    }

    if (remaining === 0) {
      return `${hours} hr`;
    }

    return `${hours} hr ${remaining} min`;
  };

  const formatPrice = (
    amount: string | null,
  ) => {
    if (!amount) {
      return "Free / Not specified";
    }

    return `₹${Number(amount).toLocaleString(
      "en-IN",
    )}`;
  };

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      {/* HERO */}

      <section className="relative overflow-hidden border-b border-white/10">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.14),transparent_35%),radial-gradient(circle_at_top_left,rgba(20,184,166,0.12),transparent_30%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-12">

          <Link
            to="/"
            className="text-sm text-white/50 transition hover:text-white"
          >
            ← Back to home
          </Link>

          <div className="mt-10 max-w-4xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-xl">

              <Sparkles
                size={15}
                className="text-amber-300"
              />

              Discover amazing places

            </div>

            <h1 className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl">

              Explore

              <span className="block text-white/40">
                places worth remembering.
              </span>

            </h1>

            <p className="mt-6 max-w-3xl text-base leading-7 text-white/55 sm:text-lg">
              Discover attractions, activities, hotels,
              restaurants and experiences for your next
              SmartTrip.
            </p>

          </div>

          {/* SEARCH */}

          <form
            onSubmit={handleSearch}
            className="mt-10 max-w-3xl"
          >

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-2xl">

              <Search
                size={20}
                className="ml-3 shrink-0 text-white/40"
              />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search Baga Beach, Gulmarg, Leh..."
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-white/30"
              />

              <button
                type="submit"
                className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-medium text-black transition hover:bg-amber-200"
              >
                Search
              </button>

            </div>

          </form>

          {/* FILTERS */}

          <div className="mt-6 flex flex-wrap gap-2">

            {[
              ["", "All"],
              ["attraction", "Attractions"],
              ["activity", "Activities"],
              ["hotel", "Hotels"],
              ["restaurant", "Restaurants"],
              ["cafe", "Cafes"],
              ["shopping", "Shopping"],
            ].map(([value, label]) => (

              <button
                key={value}
                onClick={() =>
                  handleCategoryChange(value)
                }
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  category === value
                    ? "border-amber-300 bg-amber-300 text-black"
                    : "border-white/10 bg-white/5 text-white/65 hover:border-white/25"
                }`}
              >
                {label}
              </button>

            ))}

          </div>

        </div>
      </section>

      {/* PLACES */}

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-12">

        <div className="mb-8 flex items-end justify-between gap-6">

          <div>

            <p className="text-sm uppercase tracking-[0.2em] text-white/35">
              Places
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Find something unforgettable
            </h2>

          </div>

          <span className="text-sm text-white/40">
            {places.length}{" "}
            {places.length === 1
              ? "place"
              : "places"}
          </span>

        </div>

        {/* LOADING */}

        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3, 4, 5, 6].map(
              (item) => (
                <div
                  key={item}
                  className="h-[560px] animate-pulse rounded-[28px] border border-white/10 bg-white/5"
                />
              ),
            )}

          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/10 p-6 text-red-200">
            {error}
          </div>
        )}

        {/* EMPTY */}

        {!loading &&
          !error &&
          places.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center">

              <p className="text-lg text-white/70">
                No places found.
              </p>

              <p className="mt-2 text-sm text-white/40">
                Try a different search or category.
              </p>

            </div>
          )}

        {/* CARDS */}

        {!loading &&
          !error &&
          places.length > 0 && (

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {places.map((place) => (

                <Link
                  key={place.id}
                  to={`/places/${place.id}`}
                  className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
                >

                  {/* IMAGE */}

                  <div className="relative h-[250px] overflow-hidden">

                    {place.image ? (
                      <img
                        src={place.image}
                        alt={place.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-300/20 via-white/5 to-teal-400/20">
                        <MapPin
                          size={50}
                          className="text-white/30"
                        />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                    <div className="absolute left-5 right-5 bottom-5">

                      <div className="mb-2 inline-flex rounded-full bg-black/40 px-3 py-1 text-xs text-white/75 backdrop-blur-xl">
                        {place.category_display}
                      </div>

                      <h3 className="text-2xl font-semibold">
                        {place.name}
                      </h3>

                      <p className="mt-1 text-sm text-white/65">
                        {place.destination_name}
                      </p>

                    </div>

                  </div>

                  {/* DETAILS */}

                  <div className="p-5">

                    <p className="line-clamp-3 text-sm leading-6 text-white/55">
                      {place.description ||
                        "Explore this place on your next trip."}
                    </p>

                    {/* Rating + price */}

                    <div className="mt-5 flex items-center justify-between">

                      <div className="flex items-center gap-1 text-sm">

                        <Star
                          size={15}
                          className="fill-amber-300 text-amber-300"
                        />

                        <span>
                          {place.rating || "0.0"}
                        </span>

                      </div>

                      <div className="flex items-center gap-2 text-sm text-amber-300">

                        <Ticket size={15} />

                        {formatPrice(
                          place.entry_fee,
                        )}

                      </div>

                    </div>

                    {/* Information */}

                    <div className="mt-5 grid grid-cols-2 gap-3">

                      <div className="rounded-xl bg-white/5 p-3">

                        <div className="flex items-center gap-2 text-xs text-white/40">
                          <Clock size={14} />
                          Visit
                        </div>

                        <p className="mt-1 text-sm text-white/75">
                          {formatDuration(
                            place.estimated_duration_minutes,
                          )}
                        </p>

                      </div>

                      <div className="rounded-xl bg-white/5 p-3">

                        <div className="flex items-center gap-2 text-xs text-white/40">
                          <Globe size={14} />
                          Best time
                        </div>

                        <p className="mt-1 line-clamp-2 text-sm text-white/75">
                          {place.best_time_to_visit ||
                            "Flexible"}
                        </p>

                      </div>

                    </div>

                    {/* Opening hours */}

                    {(place.opening_time ||
                      place.closing_time) && (
                      <div className="mt-4 text-sm text-white/50">
                        🕐{" "}
                        {place.opening_time ||
                          "--:--"}
                        {" - "}
                        {place.closing_time ||
                          "--:--"}
                      </div>
                    )}

                    {/* Tags */}

                    {place.tags &&
                      place.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">

                          {place.tags
                            .slice(0, 5)
                            .map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300"
                              >
                                {tag}
                              </span>
                            ))}

                        </div>
                      )}

                    {/* Footer */}

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

                      <div className="flex items-center gap-2 text-xs text-white/35">
                        <MapPin size={14} />

                        {place.latitude &&
                        place.longitude
                          ? `${place.latitude}, ${place.longitude}`
                          : "Location available"}
                      </div>

                      <span className="inline-flex items-center gap-1 text-sm text-white/75 transition group-hover:text-amber-300">
                        View details
                        <ArrowRight
                          size={16}
                        />
                      </span>

                    </div>

                  </div>

                </Link>

              ))}

            </div>
          )}

      </section>
    </main>
  );
}

export default Explore;