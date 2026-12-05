import type { Metadata } from 'next';
import HolidaysClient from '@/app/holidays/HolidaysClient';

export const metadata: Metadata = {
  title: 'India Tour Packages — Rajasthan, Kerala, Kashmir, Himachal & Char Dham',
  description:
    'Domestic holiday packages from Gurugram & Delhi: Royal Rajasthan, Kerala Backwaters, Kashmir, Himachal, Andaman, Ladakh, Uttarakhand & Char Dham Yatra.',
};

export default function IndiaTourPackagesPage() {
  return (
    <HolidaysClient
      initialCategory="india"
      eyebrow={{ en: 'Domestic Holidays', hi: 'भारत हॉलिडे पैकेज' }}
      heading={{ en: 'India Tour Packages', hi: 'भारत टूर पैकेज' }}
      subtitle={{
        en: 'Curated family, spiritual, and mountain holidays across India starting from Gurugram and Delhi NCR.',
        hi: 'गुरुग्राम और दिल्ली NCR से पूरे भारत के लिए पारिवारिक व आध्यात्मिक यात्रा पैकेज।',
      }}
    />
  );
}
