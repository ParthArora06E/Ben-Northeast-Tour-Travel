'use client';

import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/utils';
import { useLanguage } from '@/lib/language-context';

export default function WhatsAppFab() {
  const { lang } = useLanguage();
  const [hovered, setHovered] = useState(false);

  const msg =
    lang === 'en'
      ? 'Hello Ben Northeast Tour and Travel, I would like assistance with a booking or document service.'
      : 'नमस्ते Ben Northeast Tour and Travel, मुझे बुकिंग या दस्तावेज़ सेवा की जानकारी चाहिए।';

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-3">
      {hovered && (
        <span className="px-3.5 py-2 rounded-full bg-ink text-white text-xs font-sansHi border border-white/15">
          WhatsApp पर बात करें
        </span>
      )}
      <a
        href={buildWhatsAppUrl(msg)}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="WhatsApp पर बात करें"
        className="w-12 h-12 rounded-full bg-ink text-white border border-white/20 flex items-center justify-center hover:bg-accent hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
      </a>
    </div>
  );
}
