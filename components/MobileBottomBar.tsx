'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { buildWhatsAppUrl } from '@/lib/utils';
import { useLanguage } from '@/lib/language-context';

export default function MobileBottomBar() {
  const { lang } = useLanguage();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) {
        setKeyboardOpen(true);
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        if (!active || !/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) {
          setKeyboardOpen(false);
        }
      }, 120);
    };

    const initialHeight = window.innerHeight;
    const onResize = () => {
      if (window.visualViewport) {
        const diff = initialHeight - window.visualViewport.height;
        if (diff > 150) setKeyboardOpen(true);
        else if (diff < 80) setKeyboardOpen(false);
      }
    };

    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, []);

  if (keyboardOpen) return null;

  const waMsg =
    lang === 'en'
      ? 'Hello Ben Northeast Tour and Travel, I would like to enquire.'
      : 'नमस्ते Ben Northeast Tour and Travel, मुझे जानकारी चाहिए।';

  return (
    <nav
      aria-label="Mobile Quick Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-paper/95 backdrop-blur-md border-t border-line text-ink pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 divide-x divide-line h-14">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex items-center justify-center gap-2 text-xs font-medium active:bg-line/40"
        >
          <Phone className="w-4 h-4" strokeWidth={1.5} />
          <span>{lang === 'en' ? 'Call' : 'कॉल'}</span>
        </a>
        <a
          href={buildWhatsAppUrl(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-xs font-medium bg-ink text-white active:opacity-90"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          <span>WhatsApp</span>
        </a>
        <a
          href={SITE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-xs font-medium active:bg-line/40"
        >
          <MapPin className="w-4 h-4" strokeWidth={1.5} />
          <span>{lang === 'en' ? 'Directions' : 'रास्ता'}</span>
        </a>
      </div>
    </nav>
  );
}
