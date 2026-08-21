import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  DollarSign,
  Hotel,
  MapPin,
  Navigation,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import api from "../services/api";
import type { Destination, Place } from "../types/destination";

function DestinationDetails() {
  const { id } = useParams<{ id: string }>();

  const [destination, setDestination] =
    useState<Destination | null>(null);

  const [places, setPlaces] = useState<Place[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] =
    useState("all");

  useEffect(() => {
    if (!id) {
      setError("Destination ID is missing.");
      setLoading(false);
      return;
    }

    fetchDestinationData(id);
  }, [id]);

  const fetchDestinationData = async (
    destinationId: string,
  ) => {
    try {
      setLoading(true);
      setError("");

      const [destinationResponse, placesResponse] =
        await Promise.all([
          api.get<Destination>(
            `/destinations/${destinationId}/`,
          ),
          api.get<Place[]>(
            `/places/?destination=${destinationId}`,
          ),
        ]);

      setDestination(destinationResponse.data);
      setPlaces(placesResponse.data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to load this destination. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        places.map((place) => place.category),
      ),
    );

    return ["all", ...uniqueCategories];
  }, [places]);

  const filteredPlaces = useMemo(() => {
    if (activeCategory === "all") {
      return places;
    }

    return places.filter(
      (place) =>
        place.category === activeCategory,
    );
  }, [places, activeCategory]);

  const formatBudget = (value: string) => {
    const amount = Number(value);

    if (Number.isNaN(amount)) {
      return value;
    }

    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const formatCategory = (category: string) => {
    return category
      .split("_")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1),
      )
      .join(" ");
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] px-6 py-10 text-white lg:px-12">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-6 w-32 rounded-full bg-white/10" />

          <div className="mt-8 h-[560px] rounded-[32px] bg-white/5" />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="h-32 rounded-3xl bg-white/5" />
            <div className="h-32 rounded-3xl bg-white/5" />
            <div className="h-32 rounded-3xl bg-white/5" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !destination) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] px-6 text-white">
        <div className="max-w-lg text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/30">
            Destination unavailable
          </p>

          <h1 className="mt-4 text-4xl font-semibold">
            We couldn't load this place.
          </h1>

          <p className="mt-4 text-white/50">
            {error || "Destination not found."}
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-medium text-black transition hover:bg-amber-200"
          >
            <ArrowLeft size={16} />
            Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {destination.image ? (
            <img
              src={destination.image}
              alt={destination.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-amber-300/20 via-white/5 to-teal-400/20" />
          )}

          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/40 to-[#080808]" />
        </div>

        {/* Top navigation */}
        <div className="relative z-10 px-6 pt-8 lg:px-12">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 py-2 text-sm text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft size={16} />
            Explore destinations
          </Link>
        </div>

        {/* Hero content */}
        <div className="relative z-10 mx-auto flex min-h-[680px] max-w-7xl items-end px-6 pb-14 pt-24 lg:px-12">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              {destination.is_featured && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/80 backdrop-blur-xl">
                  <Sparkles
                    size={14}
                    className="text-amber-300"
                  />
                  Featured destination
                </span>
              )}

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/70 backdrop-blur-xl">
                <MapPin size={14} />
                {destination.country}
              </span>
            </div>

            <h1 className="mt-6 text-6xl font-semibold tracking-[-0.05em] sm:text-7xl lg:text-9xl">
              {destination.name}
            </h1>

            <p className="mt-4 flex items-center gap-2 text-base text-white/65 sm:text-lg">
              <Navigation size={17} />
              {destination.state
                ? `${destination.state}, ${destination.country}`
                : destination.country}
            </p>

            {destination.description && (
              <p className="mt-7 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
                {destination.description}
              </p>
            )}

            <Link
              to="/create-trip"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-4 font-medium text-black transition hover:bg-amber-200"
            >
              <Sparkles size={18} />
              Plan a trip here
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick information */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 text-white/45">
              <CalendarDays size={18} />
              <span className="text-xs uppercase tracking-[0.16em]">
                Best time
              </span>
            </div>

            <p className="mt-4 text-xl font-medium">
              {destination.best_time_to_visit ||
                "Year-round"}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 text-white/45">
              <DollarSign size={18} />
              <span className="text-xs uppercase tracking-[0.16em]">
                Average budget
              </span>
            </div>

            <p className="mt-4 text-xl font-medium text-amber-300">
              {formatBudget(
                destination.average_budget,
              )}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 text-white/45">
              <MapPin size={18} />
              <span className="text-xs uppercase tracking-[0.16em]">
                Coordinates
              </span>
            </div>

            <p className="mt-4 text-sm font-medium text-white/75">
              {destination.latitude},{" "}
              {destination.longitude}
            </p>
          </div>
        </div>
      </section>

      {/* Places */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/30">
              Discover
            </p>

            <h2 className="mt-2 text-4xl font-semibold tracking-tight">
              Places worth visiting
            </h2>

            <p className="mt-3 max-w-2xl text-white/45">
              Explore attractions, restaurants, activities
              and other places around {destination.name}.
            </p>
          </div>

          {/* Category filter */}
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    activeCategory === category
                      ? "bg-amber-300 text-black"
                      : "border border-white/10 bg-white/5 text-white/55 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {category === "all"
                    ? "All"
                    : formatCategory(category)}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredPlaces.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <p className="text-white/60">
              No places found for this category.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlaces.map((place) => (
              <article
                key={place.id}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] transition duration-500 hover:-translate-y-1 hover:border-white/20"
              >
                {/* Place image */}
                <div className="relative h-64 overflow-hidden">
                  {place.image ? (
                    <img
                      src={place.image}
                      alt={place.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/10 via-white/5 to-amber-300/10">
                      {place.category ===
                      "restaurant" ? (
                        <Utensils
                          size={48}
                          className="text-white/25"
                        />
                      ) : (
                        <MapPin
                          size={48}
                          className="text-white/25"
                        />
                      )}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-white/75 backdrop-blur-xl">
                    {place.category_display}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="text-2xl font-semibold">
                      {place.name}
                    </h3>

                    {place.address && (
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-white/55">
                        <MapPin size={13} />
                        {place.address}
                      </p>
                    )}
                  </div>
                </div>

                {/* Place information */}
                <div className="p-5">
                  {place.description && (
                    <p className="line-clamp-3 text-sm leading-6 text-white/50">
                      {place.description}
                    </p>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/15 p-3">
                      <div className="flex items-center gap-2 text-white/35">
                        <Star
                          size={14}
                          className="text-amber-300"
                        />
                        <span className="text-xs">
                          Rating
                        </span>
                      </div>

                      <p className="mt-2 font-medium">
                        {place.rating}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/15 p-3">
                      <div className="flex items-center gap-2 text-white/35">
                        <DollarSign size={14} />
                        <span className="text-xs">
                          Price level
                        </span>
                      </div>

                      <p className="mt-2 font-medium">
                        {"₹".repeat(
                          Math.max(
                            1,
                            Math.min(
                              place.price_level,
                              4,
                            ),
                          ),
                        )}
                      </p>
                    </div>
                  </div>

                  {(place.opening_time ||
                    place.closing_time) && (
                    <div className="mt-4 flex items-center gap-2 text-sm text-white/45">
                      <Clock3 size={15} />

                      <span>
                        {place.opening_time || "--:--"}{" "}
                        –{" "}
                        {place.closing_time || "--:--"}
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-amber-300"
                  >
                    View place
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Map placeholder */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-12">
        <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.035]">
          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.08),transparent_45%)]">
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]" />

            <div className="relative z-10 text-center">
              <MapPin
                size={38}
                className="mx-auto text-amber-300"
              />

              <h3 className="mt-4 text-2xl font-semibold">
                Explore {destination.name} on the map
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/40">
                Interactive maps will be connected in our Maps
                integration phase.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.045] p-8 backdrop-blur-2xl sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl" />

            <div className="relative z-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.2em] text-amber-300/70">
                Ready to explore?
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Build your perfect{" "}
                {destination.name} trip.
              </h2>

              <p className="mt-5 max-w-2xl text-white/50">
                Let SmartTrip create a personalized itinerary
                based on your dates, budget, interests and travel
                style.
              </p>

              <Link
                to="/create-trip"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-4 font-medium text-black transition hover:bg-amber-200"
              >
                <Sparkles size={18} />
                Start planning
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DestinationDetails;