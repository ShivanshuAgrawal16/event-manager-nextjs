export default function DashboardLoading() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6 lg:px-8 min-h-[60vh] flex flex-col justify-center">
      <div className="animate-pulse space-y-8">
        {/* Header skeleton */}
        <div className="space-y-3">
          <div className="h-10 bg-zinc-800 rounded-md w-1/3"></div>
          <div className="h-4 bg-zinc-800 rounded-md w-1/4"></div>
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl h-40 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="h-6 bg-zinc-800 rounded-md w-3/4"></div>
                <div className="h-4 bg-zinc-800 rounded-md w-full"></div>
              </div>
              <div className="h-8 bg-zinc-800 rounded-md w-1/4 mt-auto"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
