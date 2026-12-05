import type { Metadata } from 'next';
import HolidaysClient from '@/app/holidays/HolidaysClient';

export const metadata: Metadata = {
  title: 'North East Tour Packages from Delhi NCR',
  description:
    'Specialized North East India tour packages from Delhi & Gurugram: Meghalaya, Sikkim, Darjeeling, Assam Kaziranga, Arunachal Tawang, Nagaland, Manipur, Tripura & Mizoram.',
};

export default function NorthEastPage() {
  return (
    <HolidaysClient
      initialCategory="northeast"
      eyebrow={{ en: 'North East India Specialists', hi: 'नॉर्थईस्ट भारत विशेषज्ञ' }}
      heading={{
        en: 'North East Tour Packages from Delhi',
        hi: 'दिल्ली से नॉर्थईस्ट टूर पैकेज',
      }}
      subtitle={{
        en: 'Covering all 8 states with Inner Line Permits (ILP), airport/rail transfers, and verified local stays.',
        hi: 'ILP परमिट, ट्रांसफर और सत्यापित होटलों के साथ सभी 8 पूर्वोत्तर राज्यों के टूर।',
      }}
    />
  );
}
