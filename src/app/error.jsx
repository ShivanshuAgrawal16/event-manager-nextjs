"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-6xl font-extrabold text-transparent bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text">
          ⚠️
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-white">
            Something Went Wrong
          </h1>
          <p className="text-lg text-zinc-400">
            An unexpected error occurred. Please try again or contact support if
            the problem persists.
          </p>
        </div>

        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <p className="text-sm text-red-400 font-mono break-words">
            {error?.message || "Unknown error"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-6 rounded-md transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-2.5 px-6 rounded-md border border-zinc-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
