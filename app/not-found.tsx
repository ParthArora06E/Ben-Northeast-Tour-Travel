import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-paper min-h-[80dvh] flex items-center pt-28 pb-20">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8 w-full">
        <p className="eyebrow mb-4">Page not found</p>
        <h1 className="editorial-h1 text-ink font-display max-w-2xl">
          This route does not exist
        </h1>
        <p className="mt-4 text-base text-stone max-w-[55ch] leading-relaxed">
          The page you looked for may have moved. You can return home or browse our Northeast and India holiday itineraries.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-accent px-7 h-[52px] text-sm font-semibold text-ink hover:bg-accent-hover transition-colors"
          >
            Back to home
          </Link>
          <Link
            href="/holidays"
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-7 h-[52px] text-sm font-medium text-ink hover:border-ink transition-colors"
          >
            Explore holidays
          </Link>
        </div>
      </div>
    </div>
  );
}
