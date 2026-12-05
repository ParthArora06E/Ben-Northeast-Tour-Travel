'use client';

import React from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';

export default function FinalCtaSection() {
  const { lang, tr } = useLanguage();

  const waMsg =
    lang === 'en'
      ? 'Hello Ben Northeast Tour and Travel, I am ready to plan a journey.'
      : 'नमस्ते Ben Northeast Tour and Travel, मुझे अपनी यात्रा की योजना बनानी है।';

  return (
    <section className="py-14 lg:py-20 bg-indigoDeep text-white">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl space-y-3">
          <p className="eyebrow text-accent">{tr(SITE_CONFIG.hoursSummary)}</p>
          <h2 className="font-serif editorial-h2 text-white">
            {lang === 'en' ? 'Speak with our Gurugram desk.' : 'गुरुग्राम केंद्र से सीधे बात करें।'}
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-[50ch]">
            {lang === 'en'
              ? 'Visit our counter near Govt Primary School, Sikanderpur, DLF Phase 1, or send your trip/CSC request on WhatsApp.'
              : 'सिकंदरपुर, DLF फेज़ 1 में हमारे कार्यालय आएं या व्हाट्सएप पर विवरण भेजें।'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="h-12 px-6 rounded-xl bg-accent text-ink text-sm font-semibold inline-flex items-center gap-2 hover:bg-accent-hover transition-colors"
          >
            <Phone className="w-4 h-4" strokeWidth={1.75} />
            <span>
              {lang === 'en'
                ? `Call ${SITE_CONFIG.phoneDisplay}`
                : `कॉल: ${SITE_CONFIG.phoneDisplay}`}
            </span>
          </a>

          <a
            href={buildWhatsAppUrl(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-6 rounded-xl border border-white/30 bg-white/5 text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-white/15 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-accent" strokeWidth={1.7} />
            <span>{lang === 'en' ? 'WhatsApp Desk' : 'व्हाट्सएप करें'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
