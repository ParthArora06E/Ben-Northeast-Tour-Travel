'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MEGA_MENU_DATA } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { BLUR_DATA_URL } from '@/lib/blur';

export default function MegaMenuPanel({ onNavigate }: { onNavigate: () => void }) {
  const { lang, tr } = useLanguage();

  return (
    <div
      className="hidden xl:block absolute left-0 right-0 top-full bg-surface border-b border-line z-40"
      role="region"
      aria-label="Holidays Mega Menu"
    >
      <div className="max-w-editorial mx-auto px-8 py-10">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* 3 Clean Columns with Large Readable Links — No Icons, No Colors */}
          <div className="col-span-3">
            <p className="eyebrow text-stone mb-4">
              {lang === 'en' ? 'North East' : 'नॉर्थईस्ट'}
            </p>
            <ul className="space-y-2.5">
              {MEGA_MENU_DATA.northEastLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="link-underline text-[15px] text-ink hover:text-accent-text transition-colors"
                  >
                    {tr(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-3">
            <p className="eyebrow text-stone mb-4">
              {lang === 'en' ? 'India' : 'भारत'}
            </p>
            <ul className="space-y-2.5">
              {MEGA_MENU_DATA.indiaLinks.slice(0, 9).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="link-underline text-[15px] text-ink hover:text-accent-text transition-colors"
                  >
                    {tr(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-3">
            <p className="eyebrow text-stone mb-4">
              {lang === 'en' ? 'International' : 'अंतरराष्ट्रीय'}
            </p>
            <ul className="space-y-2.5">
              {MEGA_MENU_DATA.internationalLinks.slice(0, 9).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="link-underline text-[15px] text-ink hover:text-accent-text transition-colors"
                  >
                    {tr(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ONE Feature Photo */}
          <div className="col-span-3">
            <Link
              href={MEGA_MENU_DATA.promoCard.href}
              onClick={onNavigate}
              className="group block"
            >
              <div className="relative aspect-[4/5] w-full rounded-card overflow-hidden border border-line bg-paper">
                <Image
                  src={MEGA_MENU_DATA.promoCard.image}
                  alt={tr(MEGA_MENU_DATA.promoCard.title)}
                  fill
                  sizes="280px"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover editorial-zoom"
                />
              </div>
              <p className="mt-3 font-serif text-lg text-ink">
                {tr(MEGA_MENU_DATA.promoCard.title)}
              </p>
              <p className="text-xs text-stone mt-0.5">
                {lang === 'en' ? 'Private journeys across India and abroad' : 'भारत और विदेश में निजी यात्राएं'}
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
