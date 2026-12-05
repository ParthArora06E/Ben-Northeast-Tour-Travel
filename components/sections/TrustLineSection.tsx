'use client';

import React from 'react';
import { CLOSING_TIME_DISPLAY, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';

export default function TrustLineSection() {
  const { lang } = useLanguage();

  const items = [
    {
      numeral: `${SITE_CONFIG.rating} ★`,
      title: lang === 'en' ? 'Google Rating' : 'गूगल रेटिंग',
      sub: lang === 'en' ? 'Verified local reviews' : 'सत्यापित ग्राहक समीक्षाएं',
    },
    {
      numeral: `${SITE_CONFIG.reviewCount}+`,
      title: lang === 'en' ? 'Happy Travellers' : 'संतुष्ट यात्री',
      sub: lang === 'en' ? 'Sikanderpur & NCR clients' : 'गुरुग्राम व एनसीआर ग्राहक',
    },
    {
      numeral: 'CSC Desk',
      title: lang === 'en' ? 'Authorized Center' : 'अधिकृत सेवा केंद्र',
      sub: lang === 'en' ? 'Aadhaar, PAN, Passport & Bills' : 'आधार, पैन, पासपोर्ट व बिल',
    },
    {
      numeral: CLOSING_TIME_DISPLAY.en,
      title: lang === 'en' ? 'Open Daily Till' : 'प्रतिदिन खुला',
      sub: lang === 'en' ? 'Evening support all 7 days' : 'सप्ताह के सातों दिन उपलब्ध',
    },
  ];

  return (
    <section aria-label="Verified Credentials" className="bg-surface border-b border-line">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-line">
          {items.map((item, idx) => (
            <div key={idx} className={idx > 0 ? 'lg:pl-8' : 'lg:pr-6'}>
              <p className="font-serif text-2xl sm:text-3xl text-ink leading-none tracking-tight tabular-nums">
                {item.numeral}
              </p>
              <p className="mt-2 text-xs sm:text-sm font-medium text-ink">{item.title}</p>
              <p className="text-xs text-stone mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
