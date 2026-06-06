import dbConnect from "@/lib/dbConnect";
import Registration from "@/lib/models/Registration";
import Event from "@/lib/models/Event"; // Imported to ensure Mongoose can populate
import { cookies } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getUserRegistrations(email) {
  await dbConnect();

  try {
    const registrations = await Registration.find({ contactEmail: email })
      .populate("eventId")
      .lean();

    return registrations;
  } catch (error) {
    console.error("Dashboard Fetch Error:", error);
    return [];
  }
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const userEmailCookie = cookieStore.get("userEmail");

  const currentUserEmail = userEmailCookie?.value || "john@college.edu";

  const registrations = await getUserRegistrations(currentUserEmail);

  return (
    <main className="max-w-5xl mx-auto py-12 px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2">
          Your Dashboard
        </h1>
        <p className="text-zinc-400">
          Viewing event registrations for{" "}
          <span className="text-emerald-400 font-medium">
            {currentUserEmail}
          </span>
        </p>
      </div>

      {registrations.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
          <h2 className="text-xl font-bold text-white mb-3">
            No Registrations Found
          </h2>
          <p className="text-zinc-400 mb-6 max-w-md mx-auto">
            You haven't registered for any AAVHAAN 2026 events yet. Head over to
            the directory to see what's happening.
          </p>
          <Link
            href="/events"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-6 rounded-md transition-colors duration-200"
          >
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {registrations.map((reg) => {
            // Safety check in case the referenced event was deleted
            const event = reg.eventId;
            if (!event) return null;

            return (
              <div
                key={reg._id.toString()}
                className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white">
                    {event.title}
                  </h3>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Registered
                  </span>
                </div>

                <div className="space-y-2 mb-6 text-sm text-zinc-300">
                  <p>
                    <span className="text-zinc-500 font-medium">
                      Participant:
                    </span>{" "}
                    {reg.studentName}
                  </p>
                  <p>
                    <span className="text-zinc-500 font-medium">Venue:</span>{" "}
                    {event.venue}
                  </p>
                  <p>
                    <span className="text-zinc-500 font-medium">Date:</span>{" "}
                    {event.date
                      ? new Date(event.date).toLocaleDateString()
                      : "TBA"}
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-zinc-800">
                  <Link
                    href={`/events/${event._id}`}
                    className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors"
                  >
                    View Event Details &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
