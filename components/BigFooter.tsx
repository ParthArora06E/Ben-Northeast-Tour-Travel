'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="md:hidden w-full min-h-[44px] flex items-center justify-between eyebrow text-white/60 border-b border-white/15 py-2"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.5}
        />
      </button>

      <h3 className="hidden md:block eyebrow text-white/60 mb-5">{title}</h3>

      <ul className={`${open ? 'block py-3' : 'hidden'} md:block space-y-3 text-sm text-white/80`}>
        {links.map((item) => (
          <li key={item.href + item.label}>
            <Link
              href={item.href}
              className="inline-flex items-center min-h-[36px] md:min-h-0 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BigFooter() {
  const { lang, tr } = useLanguage();
  const year = new Date().getFullYear();

  const waMsg =
    lang === 'en'
      ? 'Hello Ben Northeast Tour and Travel, I have an enquiry.'
      : 'नमस्ते Ben Northeast Tour and Travel, मुझे जानकारी चाहिए।';

  return (
    <footer className="bg-ink text-white pt-16 sm:pt-20 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-12">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Brand + Location Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-white">Ben Northeast</p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-white/60 mt-1">
                Tour and Travel · CSC Center
              </p>
            </div>
            <p className="font-serifHi text-base text-accent">{SITE_CONFIG.hindiTagline}</p>
            <p className="text-sm text-white/75 max-w-md leading-relaxed">
              {tr(SITE_CONFIG.address)}
            </p>
            <p className="text-xs text-white/60">{tr(SITE_CONFIG.hoursSummary)}</p>
          </div>

          {/* 4 Simple Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-4 gap-6">
            <FooterColumn
              title={lang === 'en' ? 'Holidays' : 'हॉलिडे'}
              links={[
                { label: 'North East', href: '/north-east' },
                { label: 'India', href: '/india-tour-packages' },
                { label: 'International', href: '/international-tour-packages' },
                { label: 'Honeymoon', href: '/honeymoon-packages' },
              ]}
            />
            <FooterColumn
              title={lang === 'en' ? 'Bookings & CSC' : 'बुकिंग व CSC'}
              links={[
                { label: 'Flights', href: '/flights' },
                { label: 'Trains (IRCTC)', href: '/trains' },
                { label: 'Buses', href: '/buses' },
                { label: 'Documents & Bills', href: '/services' },
              ]}
            />
            <FooterColumn
              title={lang === 'en' ? 'Company' : 'संस्थान'}
              links={[
                { label: 'About Us', href: '/about-us' },
                { label: 'Journal', href: '/blog' },
                { label: 'Reviews', href: '/testimonials' },
                { label: 'Contact', href: '/contact-us' },
              ]}
            />
            <div>
              <h3 className="hidden md:block eyebrow text-white/60 mb-5">
                {lang === 'en' ? 'Direct' : 'सीधा संपर्क'}
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white break-all">
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Map Embed in Rounded Container */}
        <div className="py-10 border-b border-white/15">
          <div className="rounded-panel overflow-hidden border border-white/15 aspect-[16/10] md:aspect-[21/7] w-full bg-indigoDeep">
            <iframe
              title="Ben Northeast Tour and Travel Sikanderpur Gurugram Map"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Small Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {year} {SITE_CONFIG.name}. Pay only to official phone/UPI {SITE_CONFIG.phoneDisplay}.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="min-h-[36px] inline-flex items-center hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="min-h-[36px] inline-flex items-center hover:text-white">
              Terms
            </Link>
            <Link href="/sitemap.xml" className="min-h-[36px] inline-flex items-center hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
