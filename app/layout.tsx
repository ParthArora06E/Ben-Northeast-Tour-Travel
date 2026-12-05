import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import {
  Fraunces,
  Inter,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
} from 'next/font/google';
import './globals.css';
import { CLOSING_TIME_24H, OPENING_TIME_24H, SITE_CONFIG } from '@/data/site';
import { LanguageProvider } from '@/lib/language-context';
import { UIProvider } from '@/lib/ui-context';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import Navbar from '@/components/Navbar';
import BigFooter from '@/components/BigFooter';
import MobileBottomBar from '@/components/MobileBottomBar';
import ScrollToTop from '@/components/ScrollToTop';

const WhatsAppFab = dynamic(() => import('@/components/WhatsAppFab'), { ssr: false });
const LeadPopup = dynamic(() => import('@/components/LeadPopup'), { ssr: false });
const CookieBanner = dynamic(() => import('@/components/CookieBanner'), { ssr: false });

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-serif',
  display: 'swap',
  preload: false,
});

const notoSerifHi = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500'],
  variable: '--font-serif-hi',
  display: 'swap',
  preload: false,
});

const notoSansHi = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500'],
  variable: '--font-sans-hi',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} | Travel, Tours & CSC Services in Gurugram`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    'Boutique travel agency and CSC Center near Govt Primary School, Sikanderpur, DLF Phase 1, Sector 26, Gurugram. Rated 4.9 from 329 Google reviews. North East tours, flights, IRCTC trains, passport, Aadhaar, PAN and bill payments daily until 11:30 PM.',
  keywords: [
    'travel agency in Sikanderpur Gurugram',
    'North East tour packages from Delhi',
    'flight ticket booking Gurugram',
    'CSC center DLF Phase 1',
    'Ben Northeast Tour and Travel',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Travel, Arranged with Care`,
    description:
      '4.9 Google rating from 329 reviews. North East India and international tours, flights, trains, passport and CSC services daily until 11:30 PM.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['TravelAgency', 'LocalBusiness'],
    name: SITE_CONFIG.name,
    description:
      'Travel agency and CSC Center near Govt Primary School, Sikanderpur, DLF Phase 1, Sector 26, Gurugram offering North East, India and international tours, flight, train and bus tickets, passport, Aadhaar, PAN, electricity bills, money deposit, photo print, Xerox and laptop software assistance.',
    url: SITE_CONFIG.siteUrl,
    telephone: '+91-8826219776',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Near Govt Primary School, Sikanderpur, DLF Phase 1, Sector 26, Sikanderpur Ghosi',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      postalCode: '122002',
      addressCountry: 'IN',
    },
    openingHours: `Mo-Su ${OPENING_TIME_24H}-${CLOSING_TIME_24H}`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(SITE_CONFIG.rating),
      reviewCount: String(SITE_CONFIG.reviewCount),
      bestRating: '5',
      worstRating: '1',
    },
    areaServed: ['Gurugram', 'DLF Phase 1', 'Sikanderpur', 'Sector 26', 'Delhi NCR'],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${notoSerifHi.variable} ${notoSansHi.variable}`}
    >
      <body className="font-sans antialiased bg-paper text-ink selection:bg-ink selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <UIProvider>
            <SmoothScrollProvider>
              <ScrollToTop />
              <div className="min-h-dvh flex flex-col">
                <Navbar />
                <main id="main-content" className="flex-1">
                  {children}
                </main>
                <BigFooter />
              </div>
              <WhatsAppFab />
              <LeadPopup />
              <CookieBanner />
              <MobileBottomBar />
            </SmoothScrollProvider>
          </UIProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
