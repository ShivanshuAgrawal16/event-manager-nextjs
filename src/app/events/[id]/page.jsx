import dbConnect from "@/lib/dbConnect";
import Event from "@/lib/models/Event";
import RegistrationForm from "@/components/RegistrationForm";
import { notFound } from "next/navigation";
import Link from "next/link";

// Use dynamic rendering to avoid build-time DB connection issues
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  try {
    await dbConnect();
    const events = await Event.find({}, "_id").lean();

    return events.map((event) => ({
      id: event._id.toString(),
    }));
  } catch (error) {
    // Return empty array if DB is not available during build
    return [];
  }
}

async function getEvent(id) {
  try {
    await dbConnect();
    const event = await Event.findById(id).lean();
    if (!event) return null;

    return {
      ...event,
      _id: event._id.toString(),
      date: event.date
        ? new Date(event.date).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "TBA",
    };
  } catch (error) {
    return null;
  }
}

// 3. The Server Component
export default async function EventDetailPage({ params }) {
  const event = await getEvent(params.id);

  if (!event) {
    notFound(); // Triggers the nearest Next.js not-found.jsx boundary
  }

  return (
    <main className="max-w-6xl mx-auto py-12 px-6 lg:px-8">
      {/* Back Navigation */}
      <Link
        href="/events"
        className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 mb-8"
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
        Back to Directory
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Event Details (takes up 2/3 space) */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              {event.title}
            </h1>

            <div className="flex flex-wrap gap-4 mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-semibold">
                📍 {event.venue}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-semibold">
                🗓 {event.date}
              </span>
              {event.maxParticipants && (
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20 text-sm font-semibold">
                  👥 Max {event.maxParticipants} Participants
                </span>
              )}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-4 border-b border-zinc-800 pb-2">
              Event Description
            </h2>
            {/* Using whitespace-pre-wrap to respect line breaks from the database string */}
            <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
              {event.description}
            </p>
          </div>
        </div>

        {/* Right Column: Registration Form (takes up 1/3 space) */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <RegistrationForm eventId={event._id} />
          </div>
        </div>
      </div>
    </main>
  );
}
