export default function HotelsLoading() {
  return (
    <div className="px-5 pt-1">
      <div className="h-[220px] animate-pulse rounded-[20px] bg-light-blue sm:h-[280px]" />
      <div className="mx-auto mt-8 max-w-6xl space-y-4 px-4">
        <div className="mx-auto h-8 w-72 animate-pulse rounded bg-light-blue" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-2xl bg-light-blue"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
