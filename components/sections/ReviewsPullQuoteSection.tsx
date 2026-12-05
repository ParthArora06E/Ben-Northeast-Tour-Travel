'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { REVIEWS, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';

export default function ReviewsPullQuoteSection() {
  const { lang, tr } = useLanguage();
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(REVIEWS.length / pageSize));

  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);
  const next = () => setPage((p) => (p + 1) % totalPages);

  const visible = REVIEWS.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <section
      aria-label="Client Reviews"
      className="cv-section py-14 lg:py-20 bg-surface border-y border-line"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow text-accent-text mb-2.5">
              {lang === 'en' ? 'Verified Reviews' : 'सत्यापित ग्राहक अनुभव'}
            </p>
            <h2 className="font-serif editorial-h2 text-ink">
              {lang === 'en'
                ? `${SITE_CONFIG.rating} stars across ${SITE_CONFIG.reviewCount}+ Google reviews`
                : `${SITE_CONFIG.reviewCount}+ गूगल रिव्यूज़ में ${SITE_CONFIG.rating} स्टार रेटिंग`}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous reviews"
              className="w-10 h-10 rounded-lg border border-line bg-paper flex items-center justify-center text-ink hover:border-ink transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next reviews"
              className="w-10 h-10 rounded-lg border border-line bg-paper flex items-center justify-center text-ink hover:border-ink transition-colors"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <Link
              href="/testimonials"
              className="h-10 px-4 rounded-lg border border-line bg-paper text-xs sm:text-sm font-medium text-ink inline-flex items-center gap-1.5 hover:border-ink transition-colors"
            >
              <span>{lang === 'en' ? 'All reviews' : 'सभी रिव्यूज़'}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((rev) => (
            <article
              key={rev.id}
              className="rounded-[16px] border border-line bg-paper/60 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    role="img"
                    className="flex items-center gap-1"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-surface border border-line text-[11px] font-medium text-stone">
                    {tr(rev.serviceTag)}
                  </span>
                </div>

                <blockquote className="text-sm sm:text-[15px] text-ink leading-relaxed">
                  &ldquo;{tr(rev.comment)}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 pt-4 border-t border-line flex items-center justify-between text-xs text-stone">
                <span className="font-semibold text-ink">{rev.author}</span>
                <span>{lang === 'en' ? 'Google review' : 'गूगल रिव्यू'}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
