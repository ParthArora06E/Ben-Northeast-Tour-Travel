import type { Metadata } from 'next';
import HolidaysClient from '@/app/holidays/HolidaysClient';

export const metadata: Metadata = {
  title: 'International Tour Packages — Thailand, Dubai, Bali, Singapore & Europe',
  description:
    'International holiday packages from Delhi: Thailand, Dubai, Bali, Singapore & Malaysia, Vietnam, Nepal, Bhutan, Sri Lanka, Europe & Japan.',
};

export default function InternationalTourPackagesPage() {
  return (
    <HolidaysClient
      initialCategory="international"
      eyebrow={{ en: 'Global Holidays', hi: 'अंतरराष्ट्रीय हॉलिडे' }}
      heading={{ en: 'International Tour Packages', hi: 'अंतरराष्ट्रीय टूर पैकेज' }}
      subtitle={{
        en: 'Return flights from Delhi, tourist visa documentation at our CSC desk, hotels, and guided sightseeing.',
        hi: 'दिल्ली से रिटर्न फ्लाइट, हमारे CSC केंद्र पर वीज़ा सहायता व होटल बुकिंग।',
      }}
    />
  );
}
