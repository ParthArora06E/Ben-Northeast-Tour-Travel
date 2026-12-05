'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ABOUT_DATA, SITE_CONFIG, WHY_FOUR_POINTS } from '@/data/site';
import { useLanguage } from '@/lib/language-context';

export default function AboutUsClient() {
  const { lang, tr } = useLanguage();

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">
            {lang === 'en' ? 'About' : 'हमारे बारे में'}
          </p>
          <h1 className="font-serif editorial-h1 text-white max-w-3xl">
            {tr(ABOUT_DATA.headline)}
          </h1>
          <p className="mt-4 font-serifHi text-lg text-white/85">{SITE_CONFIG.hindiTagline}</p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            {ABOUT_DATA.story[lang].map((para, idx) => (
              <p key={idx} className="text-[17px] text-stone leading-relaxed max-w-[62ch]">
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-panel bg-surface border border-line p-6 sm:p-8 space-y-4">
            <p className="eyebrow text-accent-text">{SITE_CONFIG.shortAddress.en}</p>
            <p className="font-serif text-2xl text-ink">{SITE_CONFIG.name}</p>
            <p className="text-sm text-stone leading-relaxed">{tr(SITE_CONFIG.address)}</p>
            <p className="text-sm text-ink font-medium">{tr(SITE_CONFIG.hoursSummary)}</p>
            <div className="pt-2">
              <Link
                href="/contact-us"
                className="link-underline min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-ink"
              >
                <span>{lang === 'en' ? 'Visit or write to us' : 'संपर्क करें'}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-line">
          {WHY_FOUR_POINTS.map((p) => (
            <div key={p.num} className="space-y-2">
              <span className="font-serif text-xl text-accent-text">{p.num}</span>
              <h2 className="editorial-h3 text-ink">{tr(p.title)}</h2>
              <p className="text-sm text-stone leading-relaxed">{tr(p.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
