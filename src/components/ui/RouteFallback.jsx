export default function RouteFallback({ variant = "page" }) {
  if (variant === "hotel") {
    return (
      <div className="px-5 pt-1">
        <div className="h-[220px] animate-pulse rounded-[20px] bg-light-blue sm:h-[280px]" />
        <div className="mx-auto mt-8 max-w-6xl space-y-4 px-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-16 animate-pulse rounded-2xl bg-light-blue"
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[4/3] animate-pulse rounded-2xl bg-light-blue"
              />
            ))}
          </div>
          <div className="h-40 animate-pulse rounded-2xl bg-light-blue" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-[70vh] max-w-6xl space-y-6 px-5 py-10">
      <div className="h-[180px] animate-pulse rounded-[20px] bg-light-blue sm:h-[220px]" />
      <div className="h-10 w-2/3 max-w-xl animate-pulse rounded-xl bg-light-blue" />
      <div className="h-5 w-full max-w-2xl animate-pulse rounded-lg bg-light-blue" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-48 animate-pulse rounded-2xl bg-light-blue"
          />
        ))}
      </div>
    </div>
  );
}
