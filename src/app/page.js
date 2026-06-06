import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Navigation Bar */}
      <nav className="border-b border-zinc-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">Event Manager</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/events"
              className="text-zinc-300 hover:text-white font-medium transition-colors"
            >
              Browse Events
            </Link>
            <Link
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-md transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-6 lg:px-8 py-20 md:py-32">
          <div className="flex flex-col items-center text-center space-y-8">
            {/* Hero Badge */}
            <div className="inline-block bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2">
              <span className="text-sm font-medium text-emerald-400">
                ✨ Discover Amazing Events
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
                Connect & Create{" "}
                <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  Memories
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-zinc-400">
                Register for exciting events and connect with like-minded people
                in your community.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link
                href="/events"
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-center"
              >
                Explore Events →
              </Link>
              <Link
                href="/dashboard"
                className="bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-3 px-8 rounded-lg border border-zinc-800 transition-colors duration-200 text-center"
              >
                My Registrations
              </Link>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-8 pt-16 w-full max-w-2xl">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">100+</p>
                <p className="text-sm text-zinc-400">Events</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">5K+</p>
                <p className="text-sm text-zinc-400">Participants</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-sm text-zinc-400">Available</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-zinc-800 bg-zinc-950/50 py-20">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Why Choose Us?
              </h2>
              <p className="text-lg text-zinc-400">
                Everything you need to manage and attend events
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl">
                <div className="w-12 h-12 bg-blue-600/10 rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Instant Registration
                </h3>
                <p className="text-sm text-zinc-400">
                  Register for events in seconds with our simple and fast
                  registration system.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl">
                <div className="w-12 h-12 bg-emerald-600/10 rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Track Registrations
                </h3>
                <p className="text-sm text-zinc-400">
                  Keep track of all your event registrations in one dashboard.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl">
                <div className="w-12 h-12 bg-purple-600/10 rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-purple-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Best Value
                </h3>
                <p className="text-sm text-zinc-400">
                  Access exclusive events and offers with our comprehensive
                  platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
          <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl p-12 md:p-16 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Ready to get started?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Explore our event directory and find events that match your
              interests.
            </p>
            <Link
              href="/events"
              className="inline-block bg-black hover:bg-zinc-900 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Browse All Events
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-8">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center text-sm text-zinc-400">
          <p>&copy; 2026 Event Manager. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
