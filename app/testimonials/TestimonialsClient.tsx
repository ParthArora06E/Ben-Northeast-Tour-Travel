'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { REVIEWS, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';
import ReviewCard from '@/components/ReviewCard';

export default function TestimonialsClient() {
  const { lang } = useLanguage();

  const waMsg =
    lang === 'en'
      ? 'Hello Ben Northeast Tour and Travel, I would like to enquire.'
      : 'नमस्ते Ben Northeast Tour and Travel, मुझे सेवा के बारे में जानकारी चाहिए।';

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">
            {SITE_CONFIG.rating} / 5 · {SITE_CONFIG.reviewCount} Google reviews
          </p>
          <h1 className="font-serif editorial-h1 text-white max-w-3xl">
            {lang === 'en' ? 'Words from our travellers.' : 'यात्रियों के अनुभव।'}
          </h1>
          <p className="mt-4 max-w-[54ch] text-base text-white/80 leading-relaxed">
            {lang === 'en'
              ? 'Notes from families, commuters and travellers across Sikanderpur and Gurugram.'
              : 'सिकंदरपुर और गुरुग्राम के यात्रियों व परिवारों की समीक्षाएं।'}
          </p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-serif text-2xl text-ink">
            {lang === 'en'
              ? `Read all ${SITE_CONFIG.reviewCount}+ reviews on Google`
              : `गूगल पर सभी ${SITE_CONFIG.reviewCount}+ रिव्यूज़ पढ़ें`}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[52px] px-7 rounded-full bg-ink text-white text-sm font-medium inline-flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Open Google profile' : 'गूगल प्रोफाइल'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={buildWhatsAppUrl(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[52px] px-7 rounded-full border border-ink text-ink text-sm font-medium inline-flex items-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
