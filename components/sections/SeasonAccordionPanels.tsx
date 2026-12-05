'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SEASON_PANELS } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { BLUR_DATA_URL } from '@/lib/blur';
import Reveal from '@/components/Reveal';

export default function SeasonAccordionPanels() {
  const { lang, tr } = useLanguage();

  return (
    <section className="cv-section py-14 lg:py-20 bg-paper">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="eyebrow text-accent-text mb-2.5">
              {lang === 'en' ? 'Seasonal Planning' : 'मौसम के अनुसार'}
            </p>
            <h2 className="font-serif editorial-h2 text-ink">
              {lang === 'en' ? 'Travel in the right window.' : 'सही मौसम में सफ़र करें।'}
            </h2>
            <p className="mt-2.5 text-base text-stone max-w-[52ch]">
              {lang === 'en'
                ? 'Choose destinations when weather, roads and visibility are at their finest.'
                : 'जब मौसम और सड़कें सबसे बेहतर हों, तब सही गंतव्य चुनें।'}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEASON_PANELS.map((panel) => (
            <Link
              key={panel.id}
              href={panel.href}
              className="group rounded-[16px] border border-line bg-surface overflow-hidden flex flex-col hover:border-ink/40 transition-colors"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <Image
                  src={panel.image}
                  alt={tr(panel.title)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover editorial-zoom"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="eyebrow text-accent-text mb-1.5">{tr(panel.months)}</p>
                  <h3 className="font-serif text-2xl text-ink leading-tight">
                    {tr(panel.title)}
                  </h3>
                  <p className="mt-2 text-sm text-stone leading-relaxed">
                    {tr(panel.line)}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-line inline-flex items-center justify-between text-xs font-medium text-ink">
                  <span>
                    {lang === 'en'
                      ? `Explore ${panel.title.en.toLowerCase()} departures`
                      : `${panel.title.hi} पैकेज देखें`}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-stone group-hover:text-ink group-hover:translate-x-1 transition-all"
                    strokeWidth={1.6}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
