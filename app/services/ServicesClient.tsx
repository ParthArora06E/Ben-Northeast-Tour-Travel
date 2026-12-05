'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CSC_SERVICES, SITE_CONFIG, TRAVEL_SERVICES } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';

type FilterGroup = 'all' | 'csc' | 'travel';

export default function ServicesClient() {
  const { lang, tr } = useLanguage();
  const [group, setGroup] = useState<FilterGroup>('all');

  const allServices = [...CSC_SERVICES, ...TRAVEL_SERVICES];
  const list = group === 'all' ? allServices : allServices.filter((s) => s.group === group);

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">
            {lang === 'en' ? 'Authorised CSC & Travel Desk' : 'अधिकृत CSC व ट्रैवल डेस्क'}
          </p>
          <h1 className="font-serif editorial-h1 text-white max-w-3xl">
            {lang === 'en' ? 'Services and required documents.' : 'सेवाएं व आवश्यक दस्तावेज़।'}
          </h1>
          <p className="mt-4 max-w-[54ch] text-base text-white/80 leading-relaxed">
            {lang === 'en'
              ? 'Check what to carry before visiting our Sikanderpur, DLF Phase 1 counter. Open daily until 11:30 PM.'
              : 'सिकंदरपुर, DLF फेज़ 1 आने से पहले आवश्यक दस्तावेज़ देखें।'}
          </p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="flex flex-wrap gap-2 mb-10">
          {[
            { id: 'all' as FilterGroup, label: { en: 'All services', hi: 'सभी सेवाएं' } },
            { id: 'csc' as FilterGroup, label: { en: 'Documents & payments', hi: 'दस्तावेज़ व भुगतान' } },
            { id: 'travel' as FilterGroup, label: { en: 'Travel bookings', hi: 'यात्रा बुकिंग' } },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroup(tab.id)}
              className={`min-h-[44px] px-5 rounded-full text-sm font-medium border transition-colors ${
                group === tab.id
                  ? 'bg-ink text-white border-ink'
                  : 'bg-surface text-stone border-line hover:border-ink hover:text-ink'
              }`}
            >
              {tr(tab.label)}
            </button>
          ))}
        </div>

        <div className="divide-y divide-line border-y border-line">
          {list.map((service) => {
            const waMsg =
              lang === 'en'
                ? `Hello Ben Northeast Tour and Travel, I need assistance with "${service.title.en}".`
                : `नमस्ते Ben Northeast Tour and Travel, मुझे "${service.title.hi}" की जानकारी चाहिए।`;

            return (
              <section key={service.id} id={service.id} className="scroll-mt-28 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <p className="eyebrow text-accent-text">{tr(service.turnaround)}</p>
                    <h2 className="font-serif text-2xl sm:text-3xl text-ink">
                      {tr(service.title)}
                    </h2>
                    <p className="text-sm sm:text-base text-stone leading-relaxed max-w-[48ch]">
                      {tr(service.fullDesc)}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-4">
                      <a
                        href={buildWhatsAppUrl(waMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                      >
                        <span>{lang === 'en' ? 'Ask on WhatsApp' : 'व्हाट्सएप पर पूछें'}</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </a>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="min-h-[44px] inline-flex items-center text-sm text-stone hover:text-ink"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-card bg-surface border border-line p-5">
                      <p className="eyebrow text-stone mb-3">
                        {lang === 'en' ? 'Documents needed' : 'आवश्यक दस्तावेज़'}
                      </p>
                      <ul className="space-y-2 text-sm text-ink">
                        {service.requiredDocs.map((doc, i) => (
                          <li key={i}>{tr(doc)}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-card bg-surface border border-line p-5">
                      <p className="eyebrow text-stone mb-3">
                        {lang === 'en' ? 'Process' : 'प्रक्रिया'}
                      </p>
                      <ol className="space-y-2 text-sm text-stone">
                        {service.processSteps.map((step, i) => (
                          <li key={i}>
                            <span className="text-ink font-medium mr-1.5">0{i + 1}.</span>
                            {tr(step)}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
