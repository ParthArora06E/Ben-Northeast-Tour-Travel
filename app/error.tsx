"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-paper min-h-[80dvh] flex items-center pt-28 pb-20">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8 w-full">
        <p className="eyebrow mb-4">Something went wrong</p>
        <h1 className="editorial-h1 text-ink font-display max-w-2xl">
          Unable to load this page right now
        </h1>
        <p className="mt-4 text-base text-stone max-w-[55ch] leading-relaxed">
          Please try again, or call us directly on 088262 19776 for immediate assistance.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-full bg-accent px-7 h-[52px] text-sm font-semibold text-ink hover:bg-accent-hover transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-7 h-[52px] text-sm font-medium text-ink hover:border-ink transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
