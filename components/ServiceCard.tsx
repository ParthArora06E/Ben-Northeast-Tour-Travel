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
  TrainFront,
  Zap,
} from 'lucide-react';
import { ServiceItem } from '@/data/site';
import { useLanguage } from '@/lib/language-context';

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

export default function ServiceCard({
  service,
}: {
  service: ServiceItem;
  index?: number;
}) {
  const { tr } = useLanguage();
  const Icon = ICON_MAP[service.iconName];

  return (
    <article className="group h-full flex flex-col justify-between rounded-xl bg-white border border-borderLight p-5 hover-card">
      <div>
        <div className="w-10 h-10 rounded-lg bg-lightGrey border border-borderLight flex items-center justify-center text-navy mb-4 group-hover:border-saffron group-hover:text-saffron transition-colors">
          <Icon className="w-5 h-5" strokeWidth={1.6} />
        </div>
        <h3 className="text-base font-bold text-navy line-clamp-2">{tr(service.title)}</h3>
        <p className="mt-1.5 text-sm text-slateText leading-relaxed line-clamp-3">
          {tr(service.shortDesc)}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-borderLight flex items-center justify-between gap-2">
        <Link
          href={service.href}
          className="inline-flex items-center gap-1 min-h-[44px] text-xs font-bold text-saffron-text hover:text-navy transition-colors"
        >
          <span>{tr(service.ctaLabel)}</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
        </Link>
        <span className="text-xs text-slateText">{tr(service.turnaround)}</span>
      </div>
    </article>
  );
}
