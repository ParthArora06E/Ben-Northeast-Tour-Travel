'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Bus,
  IdCard,
  IndianRupee,
  Laptop,
  Plane,
  Printer,
  ShieldCheck,
  TrainFront,
  Zap,
} from 'lucide-react';
import { CSC_SERVICES, ServiceItem, TRAVEL_SERVICES } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import Reveal from '@/components/Reveal';

const ICON_MAP = {
  Plane,
  TrainFront,
  Bus,
  Building2,
  BookOpenCheck,
  IdCard,
  Zap,
  IndianRupee,
  Printer,
  Laptop,
};

function ServiceRowCard({
  service,
  dark = false,
}: {
  service: ServiceItem;
  dark?: boolean;
}) {
  const { tr } = useLanguage();
  const Icon = ICON_MAP[service.iconName];

  return (
    <Link
      href={service.href}
      className={`group flex items-start justify-between gap-4 py-4 border-b last:border-b-0 ${
        dark ? 'border-white/12 hover:bg-white/[0.04]' : 'border-line hover:bg-paper/70'
      } -mx-2 px-2 rounded-lg transition-colors`}
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <span
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
            dark ? 'bg-white/10 text-accent' : 'bg-paper border border-line text-ink'
          }`}
        >
          <Icon className="w-4 h-4" strokeWidth={1.7} />
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`text-base font-medium leading-snug ${
                dark ? 'text-white' : 'text-ink group-hover:text-accent-text'
              } transition-colors`}
            >
              {tr(service.title)}
            </h3>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider ${
                dark
                  ? 'bg-white/10 text-white/80'
                  : 'bg-paper border border-line text-stone'
              }`}
            >
              {tr(service.turnaround)}
            </span>
          </div>
          <p
            className={`mt-1 text-xs sm:text-sm leading-relaxed line-clamp-2 ${
              dark ? 'text-white/70' : 'text-stone'
            }`}
          >
            {tr(service.shortDesc)}
          </p>
        </div>
      </div>

      <ArrowRight
        className={`w-4 h-4 shrink-0 mt-2 transition-transform duration-200 group-hover:translate-x-1 ${
          dark ? 'text-white/60 group-hover:text-white' : 'text-stone group-hover:text-ink'
        }`}
        strokeWidth={1.6}
      />
    </Link>
  );
}

export default function ServicesHairlineSection() {
  const { lang } = useLanguage();

  return (
    <section id="services" className="cv-section py-14 lg:py-20 bg-surface border-y border-line">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow text-accent-text mb-2.5">
              {lang === 'en' ? 'Two Desks Under One Roof' : 'एक छत के नीचे दोनों सेवाएं'}
            </p>
            <h2 className="font-serif editorial-h2 text-ink">
              {lang === 'en'
                ? 'Travel ticketing & authorized CSC center.'
                : 'यात्रा टिकट बुकिंग और अधिकृत CSC केंद्र।'}
            </h2>
            <p className="mt-2.5 text-base text-stone max-w-[58ch]">
              {lang === 'en'
                ? 'Walk into our Sikanderpur counter for instant airline/IRCTC bookings alongside everyday citizen documentation, bill payments and cash deposits.'
                : 'सिकंदरपुर में तुरंत फ्लाइट, IRCTC ट्रेन टिकट और पासपोर्ट, आधार, पैन, बिजली बिल व पैसे जमा सेवाओं का लाभ उठाएं।'}
            </p>
          </div>

          <Link
            href="/services"
            className="h-11 px-5 rounded-xl border border-line bg-paper text-sm font-medium text-ink inline-flex items-center gap-2 hover:border-ink transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'en' ? 'Document checklists' : 'दस्तावेज़ सूची'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </Reveal>

        {/* Dual Executive Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Travel Ticketing Desk (5 cols) */}
          <div className="lg:col-span-5 rounded-[18px] border border-line bg-paper/50 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-line mb-2">
                <div>
                  <p className="eyebrow text-accent-text">
                    {lang === 'en' ? 'Desk 01' : 'डेस्क 01'}
                  </p>
                  <h3 className="font-serif text-2xl text-ink mt-1">
                    {lang === 'en' ? 'Travel Reservations' : 'यात्रा बुकिंग'}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-surface border border-line text-[11px] font-medium text-stone">
                  {lang === 'en' ? 'Print & PDF' : 'प्रिंट व PDF'}
                </span>
              </div>

              <div>
                {TRAVEL_SERVICES.map((srv) => (
                  <ServiceRowCard key={srv.id} service={srv} />
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
              <span className="text-xs text-stone">
                {lang === 'en'
                  ? 'Live screen fare check before payment'
                  : 'भुगतान से पहले स्क्रीन पर किराया जांच'}
              </span>
              <Link
                href="/flights"
                className="text-xs font-semibold text-ink link-underline shrink-0"
              >
                {lang === 'en' ? 'Book ticket' : 'टिकट बुक करें'}
              </Link>
            </div>
          </div>

          {/* Right Panel: Authorized CSC Citizen Desk (7 cols, Dark Navy Contrast) */}
          <div className="lg:col-span-7 rounded-[18px] bg-ink text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15 mb-3">
                <div>
                  <p className="eyebrow text-accent">
                    {lang === 'en' ? 'Desk 02 · Common Service Center' : 'डेस्क 02 · कॉमन सर्विस सेंटर'}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[26px] text-white mt-1">
                    {lang === 'en'
                      ? 'Documents, Banking & Digital Help'
                      : 'दस्तावेज़, भुगतान व डिजिटल सेवाएं'}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
                  <span>{lang === 'en' ? 'Official Receipt' : 'आधिकारिक रसीद'}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-6">
                {CSC_SERVICES.map((srv) => (
                  <ServiceRowCard key={srv.id} service={srv} dark />
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-white/75">
                {lang === 'en'
                  ? '“बिना किसी झंझट के पैसे जमा करें” · Open all 7 days till 11:30 PM'
                  : '“बिना किसी झंझट के पैसे जमा करें” · सातों दिन रात 11:30 बजे तक'}
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-ink text-xs font-semibold hover:bg-accent-hover transition-colors"
              >
                <span>{lang === 'en' ? 'All CSC checklists' : 'सभी CSC सेवाएं'}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
