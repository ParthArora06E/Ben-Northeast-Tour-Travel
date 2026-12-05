import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HOLIDAY_PACKAGES } from '@/data/site';
import HolidayDetailClient from './HolidayDetailClient';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return HOLIDAY_PACKAGES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const pkg = HOLIDAY_PACKAGES.find((p) => p.slug === params.slug);
  if (!pkg) return { title: 'Package Not Found' };
  return {
    title: `${pkg.title.en} (${pkg.durationLabel.en})`,
    description: pkg.summary.en,
  };
}

export default function HolidayDetailPage({ params }: PageProps) {
  const pkg = HOLIDAY_PACKAGES.find((p) => p.slug === params.slug);
  if (!pkg) notFound();
  return <HolidayDetailClient pkg={pkg} />;
}
