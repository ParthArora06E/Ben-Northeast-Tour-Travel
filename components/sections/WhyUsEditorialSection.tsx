'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, WHY_FOUR_POINTS, WHY_IMAGES } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { BLUR_DATA_URL } from '@/lib/blur';
import Reveal from '@/components/Reveal';
import OpenStatusBadge from '@/components/OpenStatusBadge';

export default function WhyUsEditorialSection() {
  const { lang, tr } = useLanguage();

  return (
    <section className="cv-section py-14 lg:py-20 bg-paper">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 5 cols: Photo + Gurugram Desk Visit Card */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/11] w-full rounded-[16px] overflow-hidden border border-line bg-surface">
              <Image
                src={WHY_IMAGES.editorial}
                alt={tr(WHY_IMAGES.alt)}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>

            <div className="rounded-[16px] border border-line bg-surface p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow text-accent-text">
                  {lang === 'en' ? 'Sikanderpur Office' : 'सिकंदरपुर कार्यालय'}
                </p>
                <OpenStatusBadge theme="light" showDetail={false} />
              </div>

              <div className="flex items-start gap-2.5 text-sm text-ink">
                <MapPin className="w-4 h-4 text-accent-text shrink-0 mt-1" strokeWidth={1.7} />
                <p className="leading-relaxed">{tr(SITE_CONFIG.address)}</p>
              </div>

              <div className="pt-2 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-stone">{tr(SITE_CONFIG.hoursSummary)}</span>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-ink hover:text-accent-text"
                >
                  <span>{lang === 'en' ? 'Get Directions' : 'दिशा-निर्देश'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right 7 cols: Heading + 2x2 Pillar Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="eyebrow text-accent-text mb-2.5">
                {lang === 'en' ? 'Why Ben Northeast' : 'हमारी कार्यशैली'}
              </p>
              <h2 className="font-serif editorial-h2 text-ink">
                {lang === 'en'
                  ? 'Local accountability, without guesswork.'
                  : 'भरोसेमंद स्थानीय सलाह, स्पष्ट प्रक्रिया।'}
              </h2>
              <p className="mt-2.5 text-base text-stone max-w-[56ch]">
                {lang === 'en'
                  ? 'Every booking is backed by a real physical counter near Govt Primary School, Sikanderpur—open late when schedules shift.'
                  : 'हर बुकिंग के पीछे सिकंदरपुर में हमारा वास्तविक कार्यालय और सातों दिन देर रात तक सहायता उपलब्ध है।'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_FOUR_POINTS.map((point) => (
                <div
                  key={point.num}
                  className="rounded-[14px] border border-line bg-surface p-5 sm:p-6 flex flex-col justify-between"
                >
                  <span className="font-serif text-2xl text-accent-text tabular-nums">
                    {point.num}
                  </span>
                  <div className="mt-4">
                    <h3 className="text-base sm:text-lg font-medium text-ink leading-snug">
                      {tr(point.title)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone leading-relaxed">
                      {tr(point.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
