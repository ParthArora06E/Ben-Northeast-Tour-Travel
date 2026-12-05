export default function HolidaysLoading() {
  return (
    <div className="bg-paper min-h-screen">
      <div className="bg-ink pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <div className="h-3 w-28 rounded bg-white/15 animate-pulse mb-4" />
          <div className="h-12 w-full max-w-xl rounded bg-white/15 animate-pulse" />
        </div>
      </div>
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-[14px] border border-line bg-surface overflow-hidden">
              <div className="aspect-[4/3] bg-line/60 animate-pulse" />
              <div className="p-5 space-y-3">
                <div className="h-5 w-3/4 rounded bg-line animate-pulse" />
                <div className="h-4 w-1/2 rounded bg-line/70 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
