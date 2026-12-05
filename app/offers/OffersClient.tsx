'use client';

import React from 'react';
import { HOLIDAY_PACKAGES } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import PackageCard from '@/components/PackageCard';

export default function OffersClient() {
  const { lang } = useLanguage();
  const featuredDeals = HOLIDAY_PACKAGES.filter((p) => p.recommended).slice(0, 6);

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">
            {lang === 'en' ? 'Seasonal Selections' : 'सीजनल चयन'}
          </p>
          <h1 className="font-serif editorial-h1 text-white max-w-3xl">
            {lang === 'en' ? 'Current holiday offers.' : 'मौसमी हॉलिडे पैकेज।'}
          </h1>
          <p className="mt-4 max-w-[54ch] text-base text-white/80 leading-relaxed">
            {lang === 'en'
              ? 'Early bookings and group departures arranged with transparent fares from Delhi and Gurugram.'
              : 'दिल्ली और गुरुग्राम से स्पष्ट किराए के साथ ग्रुप और अर्ली-बर्ड पैकेज।'}
          </p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDeals.map((pkg, idx) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
