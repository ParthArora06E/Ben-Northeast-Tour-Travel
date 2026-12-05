'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export default function CookieBanner() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem('ben_cookie_ok') === '1') return;
    } catch {
      // ignore
    }

    const onScroll = () => {
      if (window.scrollY > 900) {
        setVisible(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const accept = () => {
    setVisible(false);
    try {
      window.localStorage.setItem('ben_cookie_ok', '1');
    } catch {
      // ignore
    }
  };

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(64px+env(safe-area-inset-bottom))] md:bottom-6 left-4 md:left-6 right-4 md:right-auto z-30 md:max-w-sm rounded-card bg-surface border border-line px-4 py-2.5 flex items-center justify-between gap-3"
    >
      <p className="text-xs text-stone">
        {lang === 'en' ? (
          <>
            Essential storage only.{' '}
            <Link href="/privacy" className="underline text-ink">
              Privacy
            </Link>
          </>
        ) : (
          <>
            केवल आवश्यक स्टोरेज।{' '}
            <Link href="/privacy" className="underline text-ink">
              गोपनीयता
            </Link>
          </>
        )}
      </p>
      <button
        type="button"
        onClick={accept}
        className="min-h-[36px] px-3 rounded-full border border-ink text-xs font-medium text-ink hover:bg-ink hover:text-white transition-colors shrink-0"
      >
        {lang === 'en' ? 'Close' : 'ठीक है'}
      </button>
    </div>
  );
}
