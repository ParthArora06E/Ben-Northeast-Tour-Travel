'use client';

import React, { useEffect, useState } from 'react';
import { getShopOpenStatus, ShopOpenStatus } from '@/lib/utils';
import { useLanguage } from '@/lib/language-context';

export default function OpenStatusBadge({
  showDetail = true,
  theme = 'dark',
}: {
  showDetail?: boolean;
  theme?: 'light' | 'dark';
}) {
  const { tr } = useLanguage();
  const [status, setStatus] = useState<ShopOpenStatus>(() => getShopOpenStatus());

  useEffect(() => {
    setStatus(getShopOpenStatus());
    const id = window.setInterval(() => setStatus(getShopOpenStatus()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const isDark = theme === 'dark';

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium border ${
        isDark ? 'border-white/25 text-white/90' : 'border-line text-ink bg-surface'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status.isOpen ? 'bg-accent' : 'bg-stone'
        }`}
        aria-hidden="true"
      />
      <span>{tr(status.label)}</span>
      {showDetail && (
        <span className="opacity-75 hidden sm:inline">· {tr(status.detail)}</span>
      )}
    </span>
  );
}
