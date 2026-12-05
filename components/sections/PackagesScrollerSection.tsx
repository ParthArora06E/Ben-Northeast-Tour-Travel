'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HOLIDAY_PACKAGES } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import PackageCard from '@/components/PackageCard';
import Reveal from '@/components/Reveal';

type FilterTab = 'all' | 'northeast' | 'india' | 'international';

export default function PackagesScrollerSection() {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<FilterTab>('all');

  const tabs: { id: FilterTab; label: { en: string; hi: string } }[] = [
    { id: 'all', label: { en: 'Featured', hi: 'चुनिंदा' } },
    { id: 'northeast', label: { en: 'North East', hi: 'नॉर्थईस्ट' } },
    { id: 'india', label: { en: 'India', hi: 'भारत' } },
    { id: 'international', label: { en: 'International', hi: 'अंतरराष्ट्रीय' } },
  ];

  const list =
    tab === 'all'
      ? HOLIDAY_PACKAGES.filter((p) => p.recommended).slice(0, 6)
      : HOLIDAY_PACKAGES.filter((p) => p.category === tab).slice(0, 6);

  return (
    <section className="py-14 lg:py-20 bg-surface border-y border-line">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="eyebrow text-accent-text mb-2.5">
              {lang === 'en' ? 'Signature Itineraries' : 'चुनिंदा पैकेज'}
            </p>
            <h2 className="font-serif editorial-h2 text-ink">
              {lang === 'en'
                ? 'Tested routes with verified stays.'
                : 'सत्यापित होटल और निजी वाहन के साथ पैकेज।'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`h-10 px-4 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-paper text-stone hover:text-ink'
                  }`}
                >
                  {lang === 'en' ? t.label.en : t.label.hi}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Responsive 3-column Corporate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((pkg, idx) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={idx} />
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
          <p className="text-xs sm:text-sm text-stone">
            {lang === 'en'
              ? 'All itineraries can be customized with flights or IRCTC train tickets from Delhi & Gurugram.'
              : 'सभी पैकेज दिल्ली व गुरुग्राम से फ्लाइट या ट्रेन टिकट के साथ कस्टमाइज़ किए जा सकते हैं।'}
          </p>
          <Link
            href="/holidays"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink link-underline shrink-0"
          >
            <span>{lang === 'en' ? 'View all 27+ packages' : 'सभी पैकेज देखें'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </section>
  );
}
