import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

interface Destination {
  id: number;
  name: string;
  country: string;
  state?: string;
  image?: string | null;
}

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

interface LocationData {
  name: string;
  latitude: string;
  longitude: string;
}

export default function CreateTrip() {
  const [destinations, setDestinations] = useState<
    Destination[]
  >([]);

  const [places, setPlaces] = useState<Place[]>([]);

  const [loadingDestinations, setLoadingDestinations] =
    useState(true);

  const [loadingPlaces, setLoadingPlaces] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [locationLoading, setLocationLoading] =
    useState(false);

  const [message, setMessage] = useState("");

  const [location, setLocation] =
    useState<LocationData | null>(null);

  const [manualLocation, setManualLocation] =
    useState("");

  const [selectedPlaces, setSelectedPlaces] =
    useState<number[]>([]);

  const [placeSearch, setPlaceSearch] =
    useState("");

  const [placeCategory, setPlaceCategory] =
    useState("");

  const [form, setForm] = useState({
    destination: "",
    title: "",
    start_date: "",
    end_date: "",
    travelers: 1,
    budget: "",
    travel_style: "budget",
    transportation: "other",
    interests: [] as string[],
    status: "draft",
    notes: "",
  });

  const interestOptions = [
    "beaches",
    "adventure",
    "food",
    "photography",
    "culture",
    "nature",
    "shopping",
    "history",
  ];

  // --------------------------------------------------
  // Load destinations
  // --------------------------------------------------

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        setLoadingDestinations(true);

        const response =
          await api.get<Destination[]>(
            "/destinations/",
          );

        setDestinations(response.data);
      } catch (error) {
        console.error(
          "Failed to load destinations:",
          error,
        );

        setMessage(
          "Failed to load destinations.",
        );
      } finally {
        setLoadingDestinations(false);
      }
    };

    loadDestinations();
  }, []);

  // --------------------------------------------------
  // Load places when destination changes
  // --------------------------------------------------

  useEffect(() => {
    const loadPlaces = async () => {
      if (!form.destination) {
        setPlaces([]);
        setSelectedPlaces([]);
        return;
      }

      try {
        setLoadingPlaces(true);
        setMessage("");
        setSelectedPlaces([]);

        const response =
          await api.get<Place[]>(
            "/places/",
            {
              params: {
                destination:
                  form.destination,
              },
            },
          );

        setPlaces(response.data);
      } catch (error) {
        console.error(
          "Failed to load places:",
          error,
        );

        setPlaces([]);

        setMessage(
          "Failed to load tourist places.",
        );
      } finally {
        setLoadingPlaces(false);
      }
    };

    loadPlaces();
  }, [form.destination]);

  // --------------------------------------------------
  // Form change
  // --------------------------------------------------

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
        HTMLSelectElement |
        HTMLTextAreaElement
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

  // --------------------------------------------------
  // Interests
  // --------------------------------------------------

  const handleInterestChange = (
    interest: string,
  ) => {
    setForm((previous) => {
      const alreadySelected =
        previous.interests.includes(
          interest,
        );

      return {
        ...previous,
        interests: alreadySelected
          ? previous.interests.filter(
              (item) =>
                item !== interest,
            )
          : [
              ...previous.interests,
              interest,
            ],
      };
    });
  };

  // --------------------------------------------------
  // Place selection
  // --------------------------------------------------

  const togglePlace = (
    placeId: number,
  ) => {
    setSelectedPlaces(
      (previous) =>
        previous.includes(placeId)
          ? previous.filter(
              (id) => id !== placeId,
            )
          : [
              ...previous,
              placeId,
            ],
    );
  };

  // --------------------------------------------------
  // Location
  // --------------------------------------------------

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMessage(
        "Geolocation is not supported by your browser.",
      );

      return;
    }

    setLocationLoading(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          name: "Current Location",
          latitude:
            position.coords.latitude.toString(),
          longitude:
            position.coords.longitude.toString(),
        });

        setManualLocation("");
        setLocationLoading(false);
      },
      (error) => {
        console.error(
          "Geolocation error:",
          error,
        );

        setLocationLoading(false);

        setMessage(
          "Unable to get your location. Please enter it manually.",
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      },
    );
  };

  const handleManualLocation = () => {
    const value =
      manualLocation.trim();

    if (!value) {
      setMessage(
        "Please enter your starting location.",
      );

      return;
    }

    setLocation({
      name: value,
      latitude: "",
      longitude: "",
    });

    setMessage("");
  };

  // --------------------------------------------------
  // Duration
  // --------------------------------------------------

  const tripDuration = useMemo(() => {
    if (
      !form.start_date ||
      !form.end_date
    ) {
      return 0;
    }

    const start = new Date(
      form.start_date,
    );

    const end = new Date(
      form.end_date,
    );

    const difference =
      end.getTime() -
      start.getTime();

    const days =
      Math.floor(
        difference /
          (1000 * 60 * 60 * 24),
      ) + 1;

    return days > 0 ? days : 0;
  }, [
    form.start_date,
    form.end_date,
  ]);

  // --------------------------------------------------
  // Filter places
  // --------------------------------------------------

  const filteredPlaces = useMemo(() => {
    return places.filter(
      (place) => {
        const matchesSearch =
          !placeSearch.trim() ||
          place.name
            .toLowerCase()
            .includes(
              placeSearch
                .trim()
                .toLowerCase(),
            ) ||
          place.description
            .toLowerCase()
            .includes(
              placeSearch
                .trim()
                .toLowerCase(),
            );

        const matchesCategory =
          !placeCategory ||
          place.category ===
            placeCategory;

        return (
          matchesSearch &&
          matchesCategory
        );
      },
    );
  }, [
    places,
    placeSearch,
    placeCategory,
  ]);

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        places.map(
          (place) =>
            place.category,
        ),
      ),
    );
  }, [places]);

  // --------------------------------------------------
  // Submit
  // --------------------------------------------------

  const handleSubmit = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    setMessage("");

    if (!location) {
      setMessage(
        "Please select your starting location.",
      );
      return;
    }

    if (!form.destination) {
      setMessage(
        "Please select a destination.",
      );
      return;
    }

    if (!form.start_date ||
        !form.end_date) {
      setMessage(
        "Please select your trip dates.",
      );
      return;
    }

    if (tripDuration <= 0) {
      setMessage(
        "End date must be after or equal to the start date.",
      );
      return;
    }

    if (selectedPlaces.length === 0) {
      setMessage(
        "Please select at least one tourist place.",
      );
      return;
    }

    if (!form.title.trim()) {
      setMessage(
        "Please enter a trip title.",
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        destination:
          Number(form.destination),

        selected_places:
          selectedPlaces,

        starting_location_name:
          location.name,

        starting_latitude:
          location.latitude || null,

        starting_longitude:
          location.longitude || null,

        title:
          form.title.trim(),

        start_date:
          form.start_date,

        end_date:
          form.end_date,

        travelers:
          Number(form.travelers),

        budget:
          Number(form.budget),

        travel_style:
          form.travel_style,

        transportation:
          form.transportation,

        interests:
          form.interests,

        status:
          form.status,

        notes:
          form.notes.trim(),
      };

      console.log(
        "Creating trip:",
        payload,
      );

      const response =
        await api.post(
          "/trips/",
          payload,
        );

      console.log(
        "Trip created:",
        response.data,
      );

      setMessage(
        "Trip created successfully! 🎉",
      );

      setSelectedPlaces([]);
    } catch (error: any) {
      console.error(
        "Failed to create trip:",
        error,
      );

      console.error(
        "Backend response:",
        error?.response?.data,
      );

      const backendError =
        error?.response?.data;

      if (
        backendError &&
        typeof backendError ===
          "object"
      ) {
        const firstError =
          Object.values(
            backendError,
          )[0];

        if (
          Array.isArray(
            firstError,
          )
        ) {
          setMessage(
            String(
              firstError[0],
            ),
          );
        } else {
          setMessage(
            String(firstError),
          );
        }
      } else {
        setMessage(
          "Unable to create the trip.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Header */}

        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
            Smart Trip Planner
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Plan Your Trip
          </h1>

          <p className="mt-3 max-w-2xl text-gray-400">
            Choose where you're starting,
            where you're going, your dates,
            and the places you actually want
            to visit.
          </p>
        </div>

        {/* Message */}

        {message && (
          <div className="mb-6 rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-4 text-blue-300">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* =========================================
              STEP 1 — STARTING LOCATION
          ========================================== */}

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">

            <div className="mb-6">
              <div className="text-sm uppercase tracking-wider text-blue-400">
                Step 1
              </div>

              <h2 className="mt-1 text-2xl font-semibold">
                Where are you starting from?
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                We'll use this when arranging
                your first and final travel days.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">

              <button
                type="button"
                onClick={
                  handleUseCurrentLocation
                }
                disabled={
                  locationLoading
                }
                className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-5 text-left transition hover:border-blue-400 hover:bg-blue-500/20 disabled:opacity-50"
              >
                <div className="text-2xl">
                  📍
                </div>

                <div className="mt-3 font-semibold">
                  {locationLoading
                    ? "Getting your location..."
                    : "Use my current location"}
                </div>

                <p className="mt-1 text-sm text-gray-500">
                  Allow browser location access.
                </p>
              </button>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">

                <div className="font-semibold">
                  Enter manually
                </div>

                <div className="mt-3 flex gap-2">

                  <input
                    value={
                      manualLocation
                    }
                    onChange={(event) =>
                      setManualLocation(
                        event.target.value,
                      )
                    }
                    placeholder="Hyderabad, India"
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#111] px-4 py-3 outline-none focus:border-blue-500"
                  />

                  <button
                    type="button"
                    onClick={
                      handleManualLocation
                    }
                    className="rounded-lg bg-white px-5 py-3 font-medium text-black"
                  >
                    Use
                  </button>

                </div>
              </div>

            </div>

            {location && (
              <div className="mt-4 rounded-xl border border-green-500/30 bg-green-500/10 p-4">

                <p className="text-xs uppercase tracking-wider text-green-400">
                  Starting point
                </p>

                <p className="mt-1 font-semibold">
                  {location.name}
                </p>

                {location.latitude &&
                  location.longitude && (
                    <p className="mt-1 text-xs text-gray-500">
                      {location.latitude},{" "}
                      {location.longitude}
                    </p>
                  )}

              </div>
            )}

          </section>

          {/* =========================================
              STEP 2 — DESTINATION
          ========================================== */}

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">

            <div className="mb-6">
              <div className="text-sm uppercase tracking-wider text-blue-400">
                Step 2
              </div>

              <h2 className="mt-1 text-2xl font-semibold">
                Where do you want to go?
              </h2>
            </div>

            <select
              name="destination"
              value={
                form.destination
              }
              onChange={
                handleChange
              }
              disabled={
                loadingDestinations
              }
              required
              className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-4 text-white outline-none focus:border-blue-500"
            >

              <option value="">
                {loadingDestinations
                  ? "Loading destinations..."
                  : "Select destination"}
              </option>

              {destinations.map(
                (destination) => (
                  <option
                    key={destination.id}
                    value={destination.id}
                  >
                    {destination.name}
                    {destination.state
                      ? `, ${destination.state}`
                      : ""}
                    {destination.country
                      ? `, ${destination.country}`
                      : ""}
                  </option>
                ),
              )}

            </select>

          </section>

          {/* =========================================
              STEP 3 — DATES
          ========================================== */}

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">

            <div className="mb-6">
              <div className="text-sm uppercase tracking-wider text-blue-400">
                Step 3
              </div>

              <h2 className="mt-1 text-2xl font-semibold">
                When are you travelling?
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Start Date
                </label>

                <input
                  type="date"
                  name="start_date"
                  value={
                    form.start_date
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  End Date
                </label>

                <input
                  type="date"
                  name="end_date"
                  value={
                    form.end_date
                  }
                  onChange={
                    handleChange
                  }
                  min={
                    form.start_date ||
                    undefined
                  }
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

            </div>

            {tripDuration > 0 && (
              <div className="mt-4 rounded-xl bg-blue-500/10 p-4 text-blue-300">
                📅 Trip duration:{" "}
                <strong>
                  {tripDuration}{" "}
                  {tripDuration === 1
                    ? "day"
                    : "days"}
                </strong>
              </div>
            )}

          </section>

          {/* =========================================
              STEP 4 — TOURIST PLACES
          ========================================== */}

          {form.destination && (
            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">

              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

                <div>
                  <div className="text-sm uppercase tracking-wider text-blue-400">
                    Step 4
                  </div>

                  <h2 className="mt-1 text-2xl font-semibold">
                    Choose places you want to visit
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Select only the places you
                    want in your itinerary.
                  </p>
                </div>

                <div className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                  {selectedPlaces.length}{" "}
                  selected
                </div>

              </div>

              {/* Loading */}

              {loadingPlaces && (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                  {[1, 2, 3, 4, 5, 6].map(
                    (item) => (
                      <div
                        key={item}
                        className="h-[390px] animate-pulse rounded-2xl bg-white/5"
                      />
                    ),
                  )}

                </div>
              )}

              {/* Places */}

              {!loadingPlaces &&
                places.length > 0 && (
                  <>
                    {/* Filters */}

                    <div className="mb-6 grid gap-3 md:grid-cols-[1fr_auto]">

                      <input
                        value={
                          placeSearch
                        }
                        onChange={(event) =>
                          setPlaceSearch(
                            event.target.value,
                          )
                        }
                        placeholder="Search tourist places..."
                        className="rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none focus:border-blue-500"
                      />

                      <select
                        value={
                          placeCategory
                        }
                        onChange={(event) =>
                          setPlaceCategory(
                            event.target.value,
                          )
                        }
                        className="rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none"
                      >
                        <option value="">
                          All categories
                        </option>

                        {categories.map(
                          (category) => (
                            <option
                              key={
                                category
                              }
                              value={
                                category
                              }
                            >
                              {category}
                            </option>
                          ),
                        )}
                      </select>

                    </div>

                    {/* Place cards */}

                    {filteredPlaces.length ===
                      0 ? (
                      <div className="rounded-xl border border-white/10 p-8 text-center text-gray-500">
                        No places match your search.
                      </div>
                    ) : (
                      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                        {filteredPlaces.map(
                          (place) => {
                            const selected =
                              selectedPlaces.includes(
                                place.id,
                              );

                            return (
                              <button
                                key={
                                  place.id
                                }
                                type="button"
                                onClick={() =>
                                  togglePlace(
                                    place.id,
                                  )
                                }
                                className={`overflow-hidden rounded-2xl border text-left transition ${
                                  selected
                                    ? "border-blue-500 bg-blue-500/10"
                                    : "border-white/10 bg-white/[0.03] hover:border-white/30"
                                }`}
                              >

                                {/* Image */}

                                <div className="relative h-48 overflow-hidden">

                                  {place.image ? (
                                    <img
                                      src={
                                        place.image
                                      }
                                      alt={
                                        place.name
                                      }
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-500/20 via-white/5 to-amber-500/20">
                                      <span className="text-5xl">
                                        📍
                                      </span>
                                    </div>
                                  )}

                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                                  <div className="absolute right-4 top-4">

                                    <div
                                      className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                                        selected
                                          ? "border-blue-400 bg-blue-500 text-white"
                                          : "border-white/40 bg-black/40"
                                      }`}
                                    >
                                      {selected
                                        ? "✓"
                                        : ""}
                                    </div>

                                  </div>

                                  <div className="absolute bottom-4 left-4">

                                    <span className="rounded-full bg-black/50 px-3 py-1 text-xs text-white/80 backdrop-blur">
                                      {
                                        place.category_display
                                      }
                                    </span>

                                  </div>

                                </div>

                                {/* Content */}

                                <div className="p-5">

                                  <h3 className="text-xl font-semibold">
                                    {
                                      place.name
                                    }
                                  </h3>

                                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-400">
                                    {
                                      place.description
                                    }
                                  </p>

                                  <div className="mt-4 flex flex-wrap gap-2 text-xs">

                                    <span className="rounded-lg bg-white/5 px-3 py-2">
                                      ⭐{" "}
                                      {
                                        place.rating ||
                                          "0.0"
                                      }
                                    </span>

                                    {place.estimated_duration_minutes && (
                                      <span className="rounded-lg bg-white/5 px-3 py-2">
                                        ⏱{" "}
                                        {Math.round(
                                          place.estimated_duration_minutes /
                                            60,
                                        ) || 1}
                                        h
                                      </span>
                                    )}

                                    {place.entry_fee && (
                                      <span className="rounded-lg bg-white/5 px-3 py-2">
                                        🎟 ₹
                                        {Number(
                                          place.entry_fee,
                                        ).toLocaleString(
                                          "en-IN",
                                        )}
                                      </span>
                                    )}

                                  </div>

                                  {place.best_time_to_visit && (
                                    <p className="mt-4 text-xs text-blue-300">
                                      Best time:{" "}
                                      {
                                        place.best_time_to_visit
                                      }
                                    </p>
                                  )}

                                </div>

                              </button>
                            );
                          },
                        )}

                      </div>
                    )}

                    {/* Selection summary */}

                    <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">

                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">

                        <div>
                          <p className="font-semibold">
                            {selectedPlaces.length}{" "}
                            places selected
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            These are the places
                            SmartTrip will use when
                            building your itinerary.
                          </p>
                        </div>

                        {tripDuration > 0 &&
                          selectedPlaces.length >
                            tripDuration * 3 && (
                            <p className="text-sm text-amber-300">
                              ⚠️ That's a lot of
                              places for a{" "}
                              {tripDuration}-day trip.
                            </p>
                          )}

                      </div>

                    </div>
                  </>
                )}

            </section>
          )}

          {/* =========================================
              STEP 5 — TRIP DETAILS
          ========================================== */}

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">

            <div className="mb-6">
              <div className="text-sm uppercase tracking-wider text-blue-400">
                Step 5
              </div>

              <h2 className="mt-1 text-2xl font-semibold">
                Trip preferences
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Trip Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={
                    form.title
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Leh Adventure"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Travelers
                </label>

                <input
                  type="number"
                  name="travelers"
                  min="1"
                  value={
                    form.travelers
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Budget
                </label>

                <input
                  type="number"
                  name="budget"
                  min="0"
                  value={
                    form.budget
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="75000"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Travel Style
                </label>

                <select
                  name="travel_style"
                  value={
                    form.travel_style
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none"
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

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm text-gray-300">
                  Transportation
                </label>

                <select
                  name="transportation"
                  value={
                    form.transportation
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none"
                >
                  <option value="flight">
                    Flight
                  </option>

                  <option value="train">
                    Train
                  </option>

                  <option value="bus">
                    Bus
                  </option>

                  <option value="car">
                    Car
                  </option>

                  <option value="bike">
                    Bike
                  </option>

                  <option value="other">
                    Other
                  </option>
                </select>
              </div>

            </div>

            {/* Interests */}

            <div className="mt-8">

              <label className="mb-3 block text-sm text-gray-300">
                Interests
              </label>

              <div className="flex flex-wrap gap-2">

                {interestOptions.map(
                  (interest) => {
                    const selected =
                      form.interests.includes(
                        interest,
                      );

                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() =>
                          handleInterestChange(
                            interest,
                          )
                        }
                        className={`rounded-full border px-4 py-2 text-sm ${
                          selected
                            ? "border-blue-500 bg-blue-500/20 text-blue-300"
                            : "border-white/10 bg-white/5 text-gray-400"
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  },
                )}

              </div>

            </div>

            {/* Notes */}

            <div className="mt-8">

              <label className="mb-2 block text-sm text-gray-300">
                Notes
              </label>

              <textarea
                name="notes"
                value={
                  form.notes
                }
                onChange={
                  handleChange
                }
                rows={4}
                placeholder="Any special preferences..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#111] px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

          </section>

          {/* =========================================
              SUBMIT
          ========================================== */}

          <div className="sticky bottom-4">

            <button
              type="submit"
              disabled={
                loading ||
                loadingDestinations ||
                loadingPlaces ||
                !location ||
                !form.destination ||
                !form.start_date ||
                !form.end_date ||
                selectedPlaces.length === 0
              }
              className="w-full rounded-2xl bg-blue-600 px-6 py-5 text-lg font-semibold shadow-2xl transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Creating Trip..."
                : `Create Trip • ${selectedPlaces.length} places selected`}
            </button>

          </div>

        </form>
      </div>
    </main>
  );
}