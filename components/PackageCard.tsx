'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { HolidayPackage } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { formatINR } from '@/lib/utils';
import { BLUR_DATA_URL } from '@/lib/blur';

export default function PackageCard({ pkg }: { pkg: HolidayPackage; index?: number }) {
  const { lang, tr } = useLanguage();

  return (
    <article className="group h-full flex flex-col rounded-[16px] border border-line bg-surface overflow-hidden hover:border-ink/35 hover:shadow-[0_12px_30px_rgba(14,23,38,0.06)] transition-all duration-300">
      <Link
        href={`/holidays/${pkg.slug}`}
        className="relative aspect-[16/11] w-full overflow-hidden bg-ink block shrink-0"
      >
        <Image
          src={pkg.image}
          alt={tr(pkg.imageAlt)}
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1200px) 45vw, 30vw"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-cover editorial-zoom"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface/95 text-[11px] font-medium text-ink border border-line">
          {tr(pkg.durationLabel)}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="inline-flex items-center gap-1 text-xs text-stone">
            <MapPin className="w-3.5 h-3.5 text-accent-text shrink-0" strokeWidth={1.6} />
            <span className="truncate">{tr(pkg.location)}</span>
          </p>

          <Link href={`/holidays/${pkg.slug}`} className="block mt-1.5">
            <h3 className="font-serif text-xl text-ink line-clamp-2 leading-snug group-hover:text-accent-text transition-colors">
              {tr(pkg.title)}
            </h3>
          </Link>

          <p className="mt-2 text-xs text-stone line-clamp-2 leading-relaxed">
            {tr(pkg.summary)}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-line flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-stone">
              {lang === 'en' ? 'Per person from' : 'प्रति व्यक्ति से'}
            </p>
            <p className="text-base font-semibold text-ink tabular-nums">
              {formatINR(pkg.startingPrice)}
            </p>
          </div>

          <Link
            href={`/holidays/${pkg.slug}`}
            className="h-10 px-4 rounded-lg border border-line bg-paper text-xs font-medium text-ink inline-flex items-center gap-1.5 group-hover:bg-ink group-hover:text-white group-hover:border-ink transition-colors"
          >
            <span>{lang === 'en' ? 'Itinerary' : 'विवरण'}</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </article>
  );
}
