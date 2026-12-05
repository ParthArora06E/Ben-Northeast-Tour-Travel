'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TRENDING_INDIA_NORTHEAST } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { formatINR } from '@/lib/utils';
import { BLUR_DATA_URL } from '@/lib/blur';
import Reveal from '@/components/Reveal';

export default function DestinationsEditorialSection() {
  const { lang, tr } = useLanguage();

  const feature = TRENDING_INDIA_NORTHEAST[0]; // North East flagship
  const tiles = [
    TRENDING_INDIA_NORTHEAST[1], // Kashmir
    TRENDING_INDIA_NORTHEAST[2], // Rajasthan
    TRENDING_INDIA_NORTHEAST[3], // Kerala
    {
      id: 'intl-dubai-tile',
      name: { en: 'International', hi: 'अंतरराष्ट्रीय' },
      startingPrice: 28999,
      image:
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=75',
      href: '/international-tour-packages',
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-paper">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="eyebrow text-accent-text mb-2.5">
              {lang === 'en' ? 'Regions We Cover' : 'प्रमुख क्षेत्र'}
            </p>
            <h2 className="font-serif editorial-h2 text-ink">
              {lang === 'en'
                ? 'Designed by region and travel pace.'
                : 'हर क्षेत्र की चुनिंदा यात्रा योजनाएं।'}
            </h2>
            <p className="mt-2.5 text-base text-stone max-w-[54ch]">
              {lang === 'en'
                ? 'Regional expertise in all eight Northeast states, alongside private India & international holidays departing Delhi.'
                : 'पूर्वोत्तर के आठों राज्यों में विशेष अनुभव, साथ ही दिल्ली से घरेलू व अंतरराष्ट्रीय टूर।'}
            </p>
          </div>

          <Link
            href="/holidays"
            className="h-11 px-5 rounded-xl border border-line bg-surface text-sm font-medium text-ink inline-flex items-center gap-2 hover:border-ink transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'en' ? 'All Destinations' : 'सभी गंतव्य'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </Reveal>

        {/* Structured Bento Grid with Crisp Metadata Footer Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Flagship Region Card: North East */}
          <Link
            href={feature.href}
            className="lg:col-span-6 group rounded-[16px] border border-line bg-surface overflow-hidden flex flex-col hover:border-ink/40 transition-colors"
          >
            <div className="relative aspect-[16/11] lg:aspect-auto lg:flex-1 lg:min-h-[380px] overflow-hidden bg-ink">
              <Image
                src={feature.image}
                alt={tr(feature.name)}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover editorial-zoom"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/95 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink border border-line">
                {lang === 'en' ? '01 · Regional Specialist' : '01 · प्रमुख विशेषज्ञता'}
              </span>
            </div>

            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 border-t border-line bg-surface">
              <div>
                <h3 className="font-serif text-2xl sm:text-[26px] text-ink leading-tight">
                  {tr(feature.name)}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-stone">
                  {lang === 'en'
                    ? 'Meghalaya, Sikkim, Assam, Arunachal & Nagaland · Starts '
                    : 'मेघालय, सिक्किम, असम, अरुणाचल व नागालैंड · '}
                  <span className="font-semibold text-accent-text tabular-nums">
                    {formatINR(feature.startingPrice)}
                  </span>
                </p>
              </div>
              <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-white group-hover:border-ink transition-colors shrink-0">
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </span>
            </div>
          </Link>

          {/* Right 4 Structured Destination Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {tiles.map((tile, idx) => (
              <Link
                key={tile.id}
                href={tile.href}
                className="group rounded-[16px] border border-line bg-surface overflow-hidden flex flex-col hover:border-ink/40 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <Image
                    src={tile.image}
                    alt={tr(tile.name)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="object-cover editorial-zoom"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3 border-t border-line bg-surface">
                  <div>
                    <p className="text-[11px] font-medium text-stone tabular-nums">
                      0{idx + 2}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl text-ink leading-snug">
                      {tr(tile.name)}
                    </h3>
                    <p className="text-xs text-stone mt-0.5 tabular-nums">
                      {lang === 'en' ? 'From ' : 'शुरुआती '}
                      <span className="font-semibold text-accent-text">
                        {formatINR(tile.startingPrice)}
                      </span>
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-stone group-hover:text-ink group-hover:translate-x-0.5 transition-all shrink-0"
                    strokeWidth={1.6}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
