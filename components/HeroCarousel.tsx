'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { HERO_SLIDES, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { BLUR_DATA_URL } from '@/lib/blur';
import { buildWhatsAppUrl } from '@/lib/utils';
import SearchCard from './SearchCard';

export default function HeroCarousel() {
  const { lang, tr } = useLanguage();
  const [index, setIndex] = useState(0);

  // Calm crossfade across the 3 curated showcase frames
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const activeSlide = HERO_SLIDES[index];
  const waMsg =
    lang === 'en'
      ? 'Hello Ben Northeast Tour and Travel, I would like to arrange a journey or book tickets.'
      : 'नमस्ते Ben Northeast Tour and Travel, मुझे यात्रा या टिकट की जानकारी चाहिए।';

  return (
    <section
      aria-label="Introduction and Booking Desk"
      className="bg-paper pt-24 sm:pt-28 pb-10 sm:pb-14 border-b border-line"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 12-column Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 6 Columns: Executive Typography & Trust Credentials */}
          <div className="lg:col-span-6 space-y-5">
            {/* Credential Strip */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line font-medium text-ink">
                <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                <span>{SITE_CONFIG.rating} Google</span>
                <span className="text-stone">({SITE_CONFIG.reviewCount}+)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line font-medium text-stone">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-text" strokeWidth={1.75} />
                <span>{lang === 'en' ? 'Authorized CSC Center' : 'अधिकृत CSC केंद्र'}</span>
              </span>
            </div>

            <h1
              className={`text-[clamp(2.1rem,4.5vw,3.55rem)] leading-[1.08] tracking-[-0.025em] text-ink font-normal ${
                lang === 'hi' ? 'font-hindi-display' : 'font-serif'
              }`}
            >
              {tr(activeSlide.headline)}
            </h1>

            <p className="font-serifHi text-lg sm:text-xl text-accent-text font-medium">
              {SITE_CONFIG.hindiTagline}
            </p>

            <p className="text-base sm:text-[17px] text-stone leading-relaxed max-w-[54ch]">
              {tr(activeSlide.subtext)}
            </p>

            {/* Primary Actions */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link
                href="/holidays"
                className="h-12 px-6 rounded-xl bg-ink text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-indigoDeep transition-colors"
              >
                <span>{lang === 'en' ? 'Explore Holiday Packages' : 'सभी पैकेज देखें'}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>

              <a
                href={buildWhatsAppUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-5 rounded-xl border border-line bg-surface text-ink text-sm font-medium inline-flex items-center gap-2 hover:border-ink transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-accent-text" strokeWidth={1.7} />
                <span>
                  {lang === 'en' ? 'WhatsApp 088262 19776' : 'व्हाट्सएप 088262 19776'}
                </span>
              </a>
            </div>
          </div>

          {/* Right 6 Columns: Framed Architectural Photo Gallery */}
          <div className="lg:col-span-6">
            <div className="rounded-[18px] border border-line bg-surface p-2.5 shadow-[0_14px_38px_rgba(14,23,38,0.06)]">
              <div className="relative aspect-[16/11] w-full rounded-[12px] overflow-hidden bg-ink">
                <Image
                  src={activeSlide.image}
                  alt={tr(activeSlide.alt)}
                  fill
                  priority
                  loading="eager"
                  fetchPriority="high"
                  quality={55}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover transition-opacity duration-500"
                />

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14,23,38,0.02) 55%, rgba(14,23,38,0.68) 100%)',
                  }}
                />

                {/* Clean Frame Caption Bar */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-end justify-between gap-2">
                  <div className="rounded-lg bg-surface/95 backdrop-blur-sm px-3.5 py-2 border border-white/60">
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-accent-text">
                      {tr(activeSlide.location)}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-ink mt-0.5 tabular-nums">
                      {tr(activeSlide.duration)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Slide Selector Tabs underneath photo */}
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      className={`px-3 py-2 rounded-lg text-left transition-colors border ${
                        active
                          ? 'border-ink bg-ink text-white'
                          : 'border-line bg-paper/60 text-stone hover:text-ink hover:bg-paper'
                      }`}
                    >
                      <span className="block text-[11px] font-medium truncate">
                        {tr(slide.tag)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Elevated Multi-Mode Concierge Workbench */}
        <div className="mt-8 sm:mt-10">
          <SearchCard variant="workbench" />
        </div>
      </div>
    </section>
  );
}
