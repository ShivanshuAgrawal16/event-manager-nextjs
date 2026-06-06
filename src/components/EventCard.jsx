import Link from "next/link";

export default function EventCard({ event }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl shadow-sm hover:bg-zinc-800 transition-colors duration-200">
      <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
        {event.title}
      </h3>
      <p className="text-zinc-400 mb-6 line-clamp-2">{event.description}</p>

      <div className="flex justify-between items-center mt-auto">
        <span className="text-sm font-semibold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
          {event.venue}
        </span>
        <Link
          href={`/events/${event._id}`}
          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-5 rounded-md transition-colors duration-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
