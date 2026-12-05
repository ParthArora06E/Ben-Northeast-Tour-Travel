'use client';

import React from 'react';
import { ReviewItem } from '@/data/site';
import { useLanguage } from '@/lib/language-context';

export default function ReviewCard({ review }: { review: ReviewItem }) {
  const { tr } = useLanguage();

  return (
    <article className="h-full flex flex-col justify-between rounded-card bg-surface border border-line p-6">
      <div className="space-y-4">
        <p className="eyebrow text-stone">{tr(review.serviceTag)}</p>
        <p className="font-serif text-lg text-ink leading-relaxed">
          &ldquo;{tr(review.comment)}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs text-stone">
        <span className="font-medium text-ink">{review.author}</span>
        <span>{tr(review.dateLabel)}</span>
      </div>
    </article>
  );
}
