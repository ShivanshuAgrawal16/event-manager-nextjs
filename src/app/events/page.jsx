import dbConnect from "@/lib/dbConnect";
import Event from "@/lib/models/Event";
import EventCard from "@/components/EventCard";
import Link from "next/link";

export const metadata = {
  title: "Events Directory - Event Manager",
  description: "Browse and register for upcoming events",
};

// Use dynamic rendering during development, can be set to ISR in production
export const dynamic = "force-dynamic";

async function getEvents() {
  try {
    await dbConnect();
    const events = await Event.find({}).sort({ date: 1 }).lean();
    return events.map((event) => ({
      ...event,
      _id: event._id.toString(),
    }));
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return [];
  }
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <main className="max-w-6xl mx-auto py-12 px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-12">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 mb-6"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Home
        </Link>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
              Event Directory
            </h1>
            <p className="text-lg text-zinc-400">
              Discover and register for amazing events
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex gap-3">
            <Link
              href="/dashboard"
              className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-2.5 px-6 rounded-md transition-colors duration-200"
            >
              Your Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Events Grid or Empty State */}
      {events.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-zinc-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <h2 className="text-xl font-bold text-white mb-2">No Events Yet</h2>
          <p className="text-zinc-400">Check back soon for upcoming events!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}

      {/* Event Count */}
      {events.length > 0 && (
        <div className="mt-12 text-center text-zinc-400">
          <p className="text-sm">
            Showing {events.length} event{events.length !== 1 ? "s" : ""}
          </p>
        </div>
      )}
    </main>
  );
}
