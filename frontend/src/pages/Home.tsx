import {
  ArrowRight,
  LogOut,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Home() {
  const {
    user,
    isAuthenticated,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080808] text-white">
      <section className="relative min-h-screen w-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=2400&q=90"
            alt="Beautiful travel destination"
            className="h-full w-full object-cover"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/55" />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-[#080808]" />

          {/* Extra side gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20" />
        </div>

        {/* Navigation */}
        <nav className="relative z-20 flex items-center justify-between px-6 py-6 lg:px-12">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-semibold tracking-tight"
          >
            Smart<span className="text-amber-300">Trip</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 text-sm text-white/80 md:flex">
            <Link
              to="/explore"
              className="transition hover:text-white"
            >
              Explore
            </Link>

            <Link
              to="/my-trips"
              className="transition hover:text-white"
            >
              My Trips
            </Link>

            <Link
              to="/about"
              className="transition hover:text-white"
            >
              About
            </Link>
          </div>

          {/* Authentication Section */}
          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              {/* Profile */}
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm backdrop-blur-md transition hover:bg-white/15"
              >
                <User size={16} />

                <span>
                  {user.first_name || user.username}
                </span>
              </Link>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/15 bg-white/5 p-3 text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label="Logout"
                title="Logout"
              >
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm backdrop-blur-md transition hover:bg-white/20"
            >
              Sign In
            </Link>
          )}
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-[calc(100vh-100px)] items-center px-6 pb-16 lg:px-12">
          <div className="max-w-5xl">
            {/* AI Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-xl">
              <Sparkles
                size={16}
                className="text-amber-300"
              />

              AI-powered travel planning
            </div>

            {/* Main Heading */}
            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
              Your next
              <span className="block text-white/60">
                great journey
              </span>
              starts here.
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              Discover destinations, create personalized
              itineraries, manage your budget, and travel
              smarter with SmartTrip.
            </p>

            {/* Search / Plan Card */}
            <div className="mt-10 max-w-3xl rounded-[28px] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-2xl">
              <div className="flex flex-col gap-3 md:flex-row">
                {/* Destination Input */}
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-black/25 px-5 py-4">
                  <MapPin
                    className="shrink-0 text-amber-300"
                    size={20}
                  />

                  <div className="flex-1">
                    <p className="text-xs text-white/45">
                      Where do you want to go?
                    </p>

                    <input
                      type="text"
                      placeholder="Search a destination..."
                      className="mt-1 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                    />
                  </div>
                </div>

                {/* Plan Trip */}
                <Link
                  to="/create-trip"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-300 px-6 py-4 font-medium text-black transition hover:bg-amber-200"
                >
                  Plan My Trip
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/55">
              <span>
                <strong className="text-white">
                  AI
                </strong>{" "}
                itineraries
              </span>

              <span>
                <strong className="text-white">
                  Smart
                </strong>{" "}
                budgeting
              </span>

              <span>
                <strong className="text-white">
                  Live
                </strong>{" "}
                travel insights
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#080808] to-transparent" />
      </section>
    </main>
  );
}

export default Home;