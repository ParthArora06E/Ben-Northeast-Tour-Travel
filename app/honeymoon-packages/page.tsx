import type { Metadata } from 'next';
import HolidaysClient from '@/app/holidays/HolidaysClient';

export const metadata: Metadata = {
  title: 'Honeymoon Packages — India & International',
  description:
    'Curated honeymoon packages in Kashmir, Kerala, Andaman, Meghalaya, Goa, Bali, Thailand, Dubai & Europe.',
};

export default function HoneymoonPackagesPage({
  searchParams,
}: {
  searchParams?: { region?: string };
}) {
  const region = searchParams?.region;
  const initialCategory =
    region === 'india' ? 'india' : region === 'international' ? 'international' : 'all';

  return (
    <HolidaysClient
      initialCategory={initialCategory}
      initialTheme="honeymoon"
      eyebrow={{ en: 'Couples & Private Tours', hi: 'कपल व प्राइवेट टूर' }}
      heading={{ en: 'Honeymoon Packages', hi: 'हनीमून पैकेज' }}
      subtitle={{
        en: 'Private cabs, scenic stays, and seamless flight or rail bookings across India and abroad.',
        hi: 'भारत और विदेश में प्राइवेट कैब, खूबसूरत स्टे और फ्लाइट/ट्रेन बुकिंग के साथ।',
      }}
    />
  );
}
