"use client";

import { useState } from "react";
import { registerForEvent } from "@/actions/registerAction";

export default function RegistrationForm({ eventId }) {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsPending(true);
    setStatus({ type: "", message: "" });

    const formData = new FormData(event.currentTarget);
    formData.append("eventId", eventId);

    const result = await registerForEvent(formData);

    setStatus({
      type: result.success ? "success" : "error",
      message: result.message,
    });

    if (result.success) {
      event.target.reset();
    }

    setIsPending(false);
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl shadow-sm max-w-md w-full">
      <h3 className="text-2xl font-bold text-white mb-6">Register for Event</h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="studentName"
            className="block text-sm font-medium text-zinc-300 mb-1.5"
          >
            Full Name
          </label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            required
            className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-4 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors duration-200"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label
            htmlFor="contactEmail"
            className="block text-sm font-medium text-zinc-300 mb-1.5"
          >
            College Email
          </label>
          <input
            type="email"
            id="contactEmail"
            name="contactEmail"
            required
            className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-4 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors duration-200"
            placeholder="john@college.edu"
          />
        </div>

        {status.message && (
          <div
            className={`text-sm font-medium p-3 rounded-md ${
              status.type === "success"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : "bg-red-500/10 text-red-400 border border-red-500/20"
            }`}
          >
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-md transition-colors duration-200 disabled:bg-zinc-700 disabled:text-zinc-400 disabled:cursor-not-allowed"
        >
          {isPending ? "Processing..." : "Confirm Registration"}
        </button>
      </form>
    </div>
  );
}
