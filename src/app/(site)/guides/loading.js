export default function GuidesLoading() {
  return (
    <div className="px-5 pt-1">
      <div className="h-[200px] animate-pulse rounded-[20px] bg-light-blue sm:h-[240px]" />
      <div className="mx-auto mt-8 max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-2xl bg-light-blue"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
