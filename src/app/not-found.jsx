import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-6xl font-extrabold text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-white">Page Not Found</h1>
          <p className="text-lg text-zinc-400">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-6 rounded-md transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/events"
            className="bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-2.5 px-6 rounded-md border border-zinc-800 transition-colors"
          >
            Browse Events
          </Link>
        </div>
      </div>
    </div>
  );
}
