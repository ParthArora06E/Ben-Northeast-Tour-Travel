export type Lang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export type Season = 'winter' | 'summer' | 'monsoon';
export type HolidayTheme =
  | 'family'
  | 'honeymoon'
  | 'spiritual'
  | 'luxury'
  | 'adventure'
  | 'weekend'
  | 'biking';

export interface HolidayPackage {
  slug: string;
  category: 'northeast' | 'india' | 'international';
  recommended?: boolean;
  seasons: Season[];
  themes: HolidayTheme[];
  title: BilingualText;
  destination: string;
  location: BilingualText;
  durationDays: number;
  durationLabel: BilingualText;
  startingPrice: number;
  rating: number;
  bestSeason: BilingualText;
  image: string;
  imageAlt: BilingualText;
  gallery: string[];
  summary: BilingualText;
  highlights: BilingualText[];
  itinerary: {
    day: number;
    title: BilingualText;
    description: BilingualText;
  }[];
  inclusions: BilingualText[];
  exclusions: BilingualText[];
}

export interface DestinationTileItem {
  id: string;
  name: BilingualText;
  startingPrice: number;
  image: string;
  href: string;
  highlighted?: boolean;
  badge?: BilingualText;
}

export interface ServiceItem {
  id: string;
  group: 'travel' | 'csc';
  iconName:
    | 'Plane'
    | 'TrainFront'
    | 'Bus'
    | 'Building2'
    | 'BookOpenCheck'
    | 'IdCard'
    | 'Zap'
    | 'IndianRupee'
    | 'Printer'
    | 'Laptop';
  title: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  href: string;
  ctaLabel: BilingualText;
  turnaround: BilingualText;
  requiredDocs: BilingualText[];
  processSteps: BilingualText[];
}

export interface PromoBannerItem {
  id: string;
  tag: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  ctaText: BilingualText;
  href: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  dateLabel: BilingualText;
  serviceTag: BilingualText;
  comment: BilingualText;
}

export interface BlogPost {
  slug: string;
  category: BilingualText;
  readTime: BilingualText;
  publishedAt: string;
  title: BilingualText;
  excerpt: BilingualText;
  image: string;
  sections: {
    heading: BilingualText;
    body: BilingualText;
  }[];
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * ============================================================================
 * SINGLE EDITABLE CONFIGURATION — BEN NORTHEAST TOUR AND TRAVEL (CSC CENTER)
 * Update phone, opening time, packages, prices, stats, blogs, or reviews here.
 * ============================================================================
 */

export const OPENING_TIME_24H = '08:00';
export const CLOSING_TIME_24H = '23:30';

export const OPENING_TIME_DISPLAY: BilingualText = {
  en: '8:00 AM',
  hi: 'सुबह 8:00 बजे',
};

export const CLOSING_TIME_DISPLAY: BilingualText = {
  en: '11:30 PM',
  hi: 'रात 11:30 बजे',
};

export const SITE_CONFIG = {
  name: 'Ben Northeast Tour and Travel (CSC Center)',
  brandLine1: 'BEN NORTHEAST',
  brandLine2: 'Tour & Travel · CSC Center',
  category: {
    en: 'Travel Agency & CSC (Common Service Center)',
    hi: 'ट्रैवल एजेंसी एवं CSC (कॉमन सर्विस सेंटर)',
  },
  hindiTagline: 'आपका सफ़र, हमारी ज़िम्मेदारी',
  phoneDisplay: '088262 19776',
  phoneHref: 'tel:+918826219776',
  whatsappNumber: '918826219776',
  email: 'bennortheasttravel@gmail.com',
  address: {
    en: 'Near Govt Primary School, Sikanderpur, DLF Phase 1, Sector 26, Sikanderpur Ghosi, Gurugram, Haryana 122002',
    hi: 'गवर्नमेंट प्राइमरी स्कूल के पास, सिकंदरपुर, DLF फेज़ 1, सेक्टर 26, सिकंदरपुर घोसी, गुरुग्राम, हरियाणा 122002',
  },
  shortAddress: {
    en: 'Sikanderpur, DLF Phase 1, Sector 26, Gurugram',
    hi: 'सिकंदरपुर, DLF फेज़ 1, सेक्टर 26, गुरुग्राम',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ben+Northeast+Tour+and+Travel+Near+Govt+Primary+School+Sikanderpur+DLF+Phase+1+Sector+26+Gurugram+Haryana+122002',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Sikanderpur+DLF+Phase+1+Sector+26+Gurugram+Haryana+122002&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ben+Northeast+Tour+and+Travel+Sikanderpur+Gurugram',
  rating: 4.9,
  reviewCount: 329,
  hoursSummary: {
    en: `Open Daily: ${OPENING_TIME_DISPLAY.en} – ${CLOSING_TIME_DISPLAY.en}`,
    hi: `प्रतिदिन खुला: ${OPENING_TIME_DISPLAY.hi} – ${CLOSING_TIME_DISPLAY.hi}`,
  },
  // Editable portal metrics
  portalStats: {
    packages: 100,
    destinations: 50,
    ticketsBooked: 5000,
    googleReviews: 329,
  },
  fraudNotice: {
    en: 'Important Trust Notice: Please pay only to the official Ben Northeast phone/UPI (088262 19776) shown on this website. We never ask for payments from unknown numbers.',
    hi: 'जरूरी सूचना: कृपया भुगतान केवल इस वेबसाइट पर दिए गए आधिकारिक Ben Northeast नंबर/UPI (088262 19776) पर ही करें। हम किसी अनजान नंबर से भुगतान नहीं मांगते।',
  },
  siteUrl: 'https://bennortheasttravel.in',
};

export const MEGA_MENU_DATA = {
  northEastLinks: [
    { label: { en: 'All North East Packages', hi: 'सभी नॉर्थईस्ट पैकेज' }, href: '/north-east' },
    { label: { en: 'Meghalaya', hi: 'मेघालय' }, href: '/holidays/magical-meghalaya' },
    { label: { en: 'Sikkim and Darjeeling', hi: 'सिक्किम और दार्जिलिंग' }, href: '/holidays/sikkim-darjeeling-delight' },
    { label: { en: 'Assam and Kaziranga', hi: 'असम और काजीरंगा' }, href: '/holidays/kaziranga-wildlife-escape' },
    { label: { en: 'Arunachal Pradesh', hi: 'अरुणाचल प्रदेश' }, href: '/holidays/arunachal-tawang-trail' },
    { label: { en: 'Nagaland', hi: 'नागालैंड' }, href: '/holidays/nagaland-hornbill-dzukou' },
    { label: { en: 'Manipur', hi: 'मणिपुर' }, href: '/holidays/manipur-loktak-escape' },
    { label: { en: 'Tripura', hi: 'त्रिपुरा' }, href: '/holidays/tripura-royal-unakoti' },
    { label: { en: 'Mizoram', hi: 'मिज़ोरम' }, href: '/holidays/mizoram-aizawl-hills' },
  ],
  indiaLinks: [
    { label: { en: 'Rajasthan', hi: 'राजस्थान' }, href: '/holidays/royal-rajasthan' },
    { label: { en: 'Kerala', hi: 'केरल' }, href: '/holidays/kerala-backwaters' },
    { label: { en: 'Himachal', hi: 'हिमाचल' }, href: '/holidays/himachal-shimla-manali' },
    { label: { en: 'Kashmir', hi: 'कश्मीर' }, href: '/holidays/kashmir-paradise-tour' },
    { label: { en: 'Goa', hi: 'गोवा' }, href: '/holidays/goa-beach-leisure' },
    { label: { en: 'Andaman', hi: 'अंडमान' }, href: '/holidays/andaman-island-escape' },
    { label: { en: 'Uttarakhand', hi: 'उत्तराखंड' }, href: '/holidays/uttarakhand-nainital-corbett' },
    { label: { en: 'Ladakh', hi: 'लद्दाख' }, href: '/holidays/ladakh-leh-pangong' },
    { label: { en: 'Char Dham', hi: 'चार धाम' }, href: '/holidays/char-dham-yatra' },
    { label: { en: 'Spiritual Journeys', hi: 'आध्यात्मिक यात्राएं' }, href: '/holidays?theme=spiritual' },
  ],
  internationalLinks: [
    { label: { en: 'Thailand', hi: 'थाईलैंड' }, href: '/holidays/thailand-getaway' },
    { label: { en: 'Dubai', hi: 'दुबई' }, href: '/holidays/dubai-desert-explorer' },
    { label: { en: 'Bali', hi: 'बाली' }, href: '/holidays/bali-island-retreat' },
    { label: { en: 'Singapore and Malaysia', hi: 'सिंगापुर व मलेशिया' }, href: '/holidays/singapore-malaysia-family' },
    { label: { en: 'Vietnam', hi: 'वियतनाम' }, href: '/holidays/vietnam-halong-hanoi' },
    { label: { en: 'Nepal', hi: 'नेपाल' }, href: '/holidays/nepal-kathmandu-pokhara' },
    { label: { en: 'Bhutan', hi: 'भूटान' }, href: '/holidays/bhutan-paro-thimphu' },
    { label: { en: 'Sri Lanka', hi: 'श्रीलंका' }, href: '/holidays/sri-lanka-scenic-tour' },
    { label: { en: 'Europe', hi: 'यूरोप' }, href: '/holidays/europe-swiss-paris' },
    { label: { en: 'Japan', hi: 'जापान' }, href: '/holidays/japan-tokyo-kyoto' },
  ],
  uniqueExperiences: [
    { label: { en: 'Spiritual Journeys', hi: 'आध्यात्मिक यात्राएं' }, desc: { en: 'Char Dham, Varanasi, Kamakhya & Bodhgaya', hi: 'चार धाम, वाराणसी, कामाख्या दर्शन' }, href: '/holidays?theme=spiritual' },
    { label: { en: 'Luxury Stays', hi: 'लग्ज़री स्टे' }, desc: { en: 'Handpicked 4★ & 5★ resorts in India & Dubai', hi: 'चुनिंदा प्रीमियम होटल और रिसॉर्ट' }, href: '/holidays?theme=luxury' },
    { label: { en: 'Short Getaways', hi: 'वीकेंड गेटअवे' }, desc: { en: '3–4 day escapes from Delhi & Gurugram', hi: 'दिल्ली व गुरुग्राम से 3-4 दिन की यात्रा' }, href: '/holidays?theme=weekend' },
    { label: { en: 'Bike Tours', hi: 'बाइक टूर' }, desc: { en: 'Ladakh, Spiti & Meghalaya road expeditions', hi: 'लद्दाख व मेघालय रोड ट्रिप' }, href: '/holidays?theme=biking' },
  ],
  honeymoonLinks: [
    { label: { en: 'India Honeymoon Packages', hi: 'भारत हनीमून पैकेज' }, desc: { en: 'Kashmir, Kerala, Andaman, Meghalaya & Goa', hi: 'कश्मीर, केरल, अंडमान, मेघालय व गोवा' }, href: '/honeymoon-packages?region=india' },
    { label: { en: 'International Honeymoon Packages', hi: 'अंतरराष्ट्रीय हनीमून पैकेज' }, desc: { en: 'Bali, Thailand, Dubai, Europe & Singapore', hi: 'बाली, थाईलैंड, दुबई व सिंगापुर' }, href: '/honeymoon-packages?region=international' },
  ],
  promoCard: {
    title: { en: 'Honeymoon Packages', hi: 'हनीमून पैकेज' },
    subtitle: { en: 'Curated private stays in Kashmir, Kerala, Bali & Meghalaya', hi: 'कश्मीर, केरल, बाली व मेघालय के खास पैकेज' },
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    href: '/honeymoon-packages',
  },
};

export const HERO_SLIDES = [
  {
    id: 'slide-meghalaya',
    tag: { en: '01 · Meghalaya', hi: '01 · मेघालय' },
    location: { en: 'Shillong · Cherrapunji · Dawki', hi: 'शिलॉन्ग · चेरापूंजी · डावकी' },
    duration: { en: '6 Days · From ₹18,999', hi: '6 दिन · ₹18,999 से' },
    headline: {
      en: 'Northeast & India journeys, planned from Gurugram.',
      hi: 'गुरुग्राम से पूर्वोत्तर और पूरे भारत की सहेजी यात्राएं।',
    },
    subtext: {
      en: 'Private family & custom holidays across all eight Northeast states, domestic circuits and international getaways—paired with an authorized CSC desk open daily until 11:30 PM.',
      hi: 'आठों पूर्वोत्तर राज्यों, घरेलू व अंतरराष्ट्रीय टूर के साथ अधिकृत CSC सेवा केंद्र—प्रतिदिन रात 11:30 बजे तक खुला।',
    },
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=75',
    alt: {
      en: 'Sunlit green misty hills and valleys of Meghalaya in North East India',
      hi: 'मेघालय की धुंध भरी हरी पहाड़ियां और वादियां',
    },
  },
  {
    id: 'slide-sikkim',
    tag: { en: '02 · Sikkim & Darjeeling', hi: '02 · सिक्किम व दार्जिलिंग' },
    location: { en: 'Gangtok · Lachung · Tsomgo', hi: 'गंगटोक · लाचुंग · त्सोमगो' },
    duration: { en: '6 Days · From ₹16,499', hi: '6 दिन · ₹16,499 से' },
    headline: {
      en: 'Northeast & India journeys, planned from Gurugram.',
      hi: 'गुरुग्राम से पूर्वोत्तर और पूरे भारत की सहेजी यात्राएं।',
    },
    subtext: {
      en: 'Handled end-to-end from Delhi flights & NJP rail transfers to mountain permits, vetted stays and private Innova drivers.',
      hi: 'दिल्ली फ्लाइट व ट्रेन बुकिंग से लेकर पर्वतीय परमिट, होटल और निजी वाहन तक संपूर्ण व्यवस्था।',
    },
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=75',
    alt: {
      en: 'Himalayan mountain passes and monasteries in Sikkim',
      hi: 'सिक्किम की हिमालय पर्वत श्रृंखला और मठ',
    },
  },
  {
    id: 'slide-desk',
    tag: { en: '03 · Flights & CSC Desk', hi: '03 · टिकट व CSC केंद्र' },
    location: { en: 'Sikanderpur · DLF Phase 1', hi: 'सिकंदरपुर · DLF फेज़ 1' },
    duration: { en: 'Open Daily · Till 11:30 PM', hi: 'प्रतिदिन · रात 11:30 तक' },
    headline: {
      en: 'Northeast & India journeys, planned from Gurugram.',
      hi: 'गुरुग्राम से पूर्वोत्तर और पूरे भारत की सहेजी यात्राएं।',
    },
    subtext: {
      en: 'Instant flights, authorized IRCTC train tickets, passport assistance, Aadhaar/PAN updates, bill payments and cash deposit at one desk.',
      hi: 'फ्लाइट, IRCTC ट्रेन टिकट, पासपोर्ट, आधार/पैन, बिजली बिल और पैसे जमा सेवाएं एक ही काउंटर पर।',
    },
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=75',
    alt: {
      en: 'Commercial aircraft wing soaring above bright clouds',
      hi: 'बादलों के ऊपर उड़ते विमान का दृश्य',
    },
  },
];

export const SEASON_PANELS = [
  {
    id: 'winter' as Season,
    title: { en: 'Winter', hi: 'सर्दी' },
    months: { en: 'October to February', hi: 'अक्टूबर से फरवरी' },
    line: {
      en: 'Clear rivers in Dawki, Kaziranga safaris and sunlit Rajasthan forts.',
      hi: 'डावकी की साफ नदी, काजीरंगा सफारी और राजस्थान के किले।',
    },
    image:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=75',
    href: '/holidays?season=winter',
  },
  {
    id: 'summer' as Season,
    title: { en: 'Summer', hi: 'गर्मी' },
    months: { en: 'March to June', hi: 'मार्च से जून' },
    line: {
      en: 'Cool mountain roads in Sikkim, Tawang, Kashmir and Himachal.',
      hi: 'सिक्किम, तवांग, कश्मीर और हिमाचल की ठंडी पहाड़ी राहें।',
    },
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=75',
    href: '/holidays?season=summer',
  },
  {
    id: 'monsoon' as Season,
    title: { en: 'Monsoon', hi: 'मानसून' },
    months: { en: 'July to September', hi: 'जुलाई से सितंबर' },
    line: {
      en: 'Waterfalls in Meghalaya, quiet Kerala backwaters and green valleys.',
      hi: 'मेघालय के झरने और केरल के शांत बैकवाटर्स।',
    },
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=75',
    href: '/holidays?season=monsoon',
  },
];

export const WHY_FOUR_POINTS = [
  {
    num: '01',
    title: { en: 'Transparent fares and pricing', hi: 'स्पष्ट किराया और कीमत' },
    desc: {
      en: 'Every ticket fare and itinerary cost is reviewed with you on screen before confirmation.',
      hi: 'हर टिकट किराया और पैकेज खर्च बुकिंग से पहले आपके साथ जांचा जाता है।',
    },
  },
  {
    num: '02',
    title: { en: 'North East regional familiarity', hi: 'नॉर्थईस्ट भारत की गहरी समझ' },
    desc: {
      en: 'Practical route advice, verified stays and Inner Line Permits across all eight states.',
      hi: 'सभी आठ पूर्वोत्तर राज्यों के लिए सटीक रूट सलाह और ILP परमिट सहायता।',
    },
  },
  {
    num: '03',
    title: { en: 'Travel and documents together', hi: 'यात्रा और दस्तावेज़ एक ही जगह' },
    desc: {
      en: 'Flights, IRCTC trains and tours alongside Passport, Aadhaar, PAN, bills and prints.',
      hi: 'फ्लाइट, ट्रेन और टूर के साथ पासपोर्ट, आधार, पैन, बिल व प्रिंट सेवाएं।',
    },
  },
  {
    num: '04',
    title: { en: 'Open daily until 11:30 PM', hi: 'प्रतिदिन रात 11:30 बजे तक खुला' },
    desc: {
      en: 'Seven days a week in Sikanderpur, DLF Phase 1, for evening and urgent requests.',
      hi: 'सिकंदरपुर, DLF फेज़ 1 में सप्ताह के सातों दिन देर शाम तक उपलब्ध।',
    },
  },
];

export const WHY_IMAGES = {
  editorial:
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=75',
  alt: {
    en: 'Morning sunlight across Himalayan mountain ridges',
    hi: 'हिमालय की पहाड़ियों पर सुबह की धूप',
  },
};

export const USP_STRIP_ITEMS: BilingualText[] = [
  { en: 'Trusted Local Travel Experts', hi: 'भरोसेमंद स्थानीय ट्रैवल विशेषज्ञ' },
  { en: '4.9★ on Google (329+ Reviews)', hi: 'गूगल पर 4.9★ (329+ रिव्यूज़)' },
  { en: 'Honest Pricing', hi: 'ईमानदार व पारदर्शी कीमत' },
  { en: 'Fully Customizable Packages', hi: 'पूर्णतः कस्टमाइज़ेबल पैकेज' },
  { en: 'CSC Authorized Centre', hi: 'अधिकृत CSC केंद्र' },
  { en: 'Open till 11:30 PM', hi: 'रात 11:30 बजे तक खुला' },
  { en: 'Hindi / English / Assamese support', hi: 'हिंदी / अंग्रेजी / असमिया सहायता' },
];

export const HOLIDAY_PACKAGES: HolidayPackage[] = [
  // ================= NORTH EAST PACKAGES =================
  {
    slug: 'magical-meghalaya',
    category: 'northeast',
    recommended: true,
    seasons: ['winter', 'summer', 'monsoon'],
    themes: ['family', 'honeymoon', 'adventure', 'weekend'],
    title: { en: 'Meghalaya Hills & Root Bridges', hi: 'मेघालय — शिलॉन्ग व डावकी' },
    destination: 'Meghalaya',
    location: { en: 'Guwahati · Shillong · Cherrapunji · Dawki', hi: 'गुवाहाटी · शिलॉन्ग · चेरापूंजी · डावकी' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 18999,
    rating: 4.9,
    bestSeason: { en: 'Oct – May', hi: 'अक्टूबर – मई' },
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Lush waterfalls and valleys of Meghalaya', hi: 'मेघालय के झरने और वादियां' },
    gallery: [
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    ],
    summary: {
      en: 'Living root bridges, crystal Umngot river boating at Dawki, Asia’s cleanest village Mawlynnong, and Nohkalikai Falls.',
      hi: 'लिविंग रूट ब्रिज, डावकी नदी में बोटिंग, मावलिनॉन्ग गांव और नोहकलिकाई झरने की सैर।',
    },
    highlights: [
      { en: 'Double-Decker Living Root Bridge trek', hi: 'डबल-डेकर लिविंग रूट ब्रिज ट्रेक' },
      { en: 'Dawki river boating & Krang Suri Falls', hi: 'डावकी बोटिंग और क्रांग सूरी झरना' },
      { en: 'Private cab from Guwahati Airport/Station', hi: 'गुवाहाटी से प्राइवेट कैब' },
    ],
    itinerary: [
      { day: 1, title: { en: 'Guwahati to Shillong', hi: 'गुवाहाटी से शिलॉन्ग' }, description: { en: 'Pickup, Umiam Lake stop, and Police Bazar evening.', hi: 'पिकअप, उमियम झील व शिलॉन्ग विश्राम।' } },
      { day: 2, title: { en: 'Shillong to Cherrapunji', hi: 'शिलॉन्ग से चेरापूंजी' }, description: { en: 'Elephant Falls, Nohkalikai Falls & Mawsmai Cave.', hi: 'एलिफेंट व नोहकलिकाई फॉल्स दर्शन।' } },
      { day: 3, title: { en: 'Nongriat Living Root Bridge', hi: 'लिविंग रूट ब्रिज' }, description: { en: 'Guided hike from Tyrna village to Double-Decker Root Bridge.', hi: 'टिरना गांव से गाइडेड ट्रेक।' } },
      { day: 4, title: { en: 'Mawlynnong & Dawki', hi: 'मावलिनॉन्ग व डावकी' }, description: { en: 'Cleanest village walk and Umngot River boating.', hi: 'गांव भ्रमण व उमंगोट नदी बोटिंग।' } },
      { day: 5, title: { en: 'Krang Suri & Laitlum Canyon', hi: 'क्रांग सूरी व लैतलुम' }, description: { en: 'Turquoise falls and Laitlum ridge views.', hi: 'झरना व कैन्यन दर्शन।' } },
      { day: 6, title: { en: 'Guwahati Departure', hi: 'गुवाहाटी प्रस्थान' }, description: { en: 'Transfer to Guwahati Airport / Station.', hi: 'एयरपोर्ट / स्टेशन ड्रॉप।' } },
    ],
    inclusions: [
      { en: '5 Nights hotels/homestays with daily breakfast', hi: '5 रातें होटल/होमस्टे व नाश्ता' },
      { en: 'Private AC vehicle for all transfers & sightseeing', hi: 'सभी ट्रांसफर व दर्शनीय स्थलों के लिए प्राइवेट कैब' },
    ],
    exclusions: [
      { en: 'Flights / Train tickets (available at our counter)', hi: 'फ्लाइट / ट्रेन टिकट' },
      { en: 'Entry tickets & Dawki boating charges', hi: 'प्रवेश व बोटिंग शुल्क' },
    ],
  },
  {
    slug: 'sikkim-darjeeling-delight',
    category: 'northeast',
    recommended: true,
    seasons: ['winter', 'summer'],
    themes: ['family', 'honeymoon', 'luxury'],
    title: { en: 'Sikkim & Darjeeling Tea Country', hi: 'सिक्किम और दार्जिलिंग' },
    destination: 'Sikkim & Darjeeling',
    location: { en: 'Gangtok · Tsomgo Lake · Nathula · Darjeeling', hi: 'गंगटोक · त्सोमगो झील · नाथूला · दार्जिलिंग' },
    durationDays: 7,
    durationLabel: { en: '6 Nights / 7 Days', hi: '6 रातें / 7 दिन' },
    startingPrice: 21500,
    rating: 4.9,
    bestSeason: { en: 'Mar – Jun & Oct – Dec', hi: 'मार्च – जून व अक्टूबर – दिसंबर' },
    image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Darjeeling tea plantations and misty hills', hi: 'दार्जिलिंग के चाय बागान और पहाड़' },
    gallery: ['https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Tiger Hill Kanchenjunga sunrise, Tsomgo Lake, Baba Mandir, Darjeeling Toy Train, and tea gardens.',
      hi: 'टाइगर हिल सूर्योदय, त्सोमगो झील, बाबा मंदिर और दार्जिलिंग चाय बागान।',
    },
    highlights: [
      { en: 'Tsomgo Lake & Baba Mandir trip', hi: 'त्सोमगो झील व बाबा मंदिर' },
      { en: 'Tiger Hill sunrise & Batasia Loop', hi: 'टाइगर हिल सूर्योदय' },
    ],
    itinerary: [
      { day: 1, title: { en: 'Bagdogra / NJP to Gangtok', hi: 'गंगटोक आगमन' }, description: { en: 'Teesta drive & MG Marg evening.', hi: 'तीस्ता ड्राइव व MG मार्ग।' } },
      { day: 2, title: { en: 'Tsomgo Lake & Baba Mandir', hi: 'त्सोमगो झील' }, description: { en: 'Snow lake excursion (Nathula optional).', hi: 'त्सोमगो झील दर्शन।' } },
      { day: 3, title: { en: 'Gangtok Local Tour', hi: 'गंगटोक भ्रमण' }, description: { en: 'Rumtek Monastery, Tashi View Point & Ropeway.', hi: 'मठ व रोपवे।' } },
      { day: 4, title: { en: 'Gangtok to Darjeeling', hi: 'दार्जिलिंग प्रस्थान' }, description: { en: 'Scenic drive through tea estates.', hi: 'चाय बागान ड्राइव।' } },
      { day: 5, title: { en: 'Tiger Hill Sunrise', hi: 'टाइगर हिल' }, description: { en: 'Kanchenjunga view, Ghoom Monastery & Tea Garden.', hi: 'कंचनजंगा सूर्योदय व घूम मठ।' } },
      { day: 6, title: { en: 'Mirik Lake Excursion', hi: 'मिरिक झील' }, description: { en: 'Relaxed lake visit and shopping.', hi: 'मिरिक झील की सैर।' } },
      { day: 7, title: { en: 'Bagdogra / NJP Drop', hi: 'वापसी प्रस्थान' }, description: { en: 'Transfer to airport or station.', hi: 'एयरपोर्ट / स्टेशन ड्रॉप।' } },
    ],
    inclusions: [{ en: '6 Nights hotel, breakfast, dinner, cab & permits', hi: '6 रातें होटल, भोजन, कैब व परमिट' }],
    exclusions: [{ en: 'Air/Rail fares and Nathula supplement', hi: 'फ्लाइट/ट्रेन व नाथूला शुल्क' }],
  },
  {
    slug: 'kaziranga-wildlife-escape',
    category: 'northeast',
    recommended: true,
    seasons: ['winter'],
    themes: ['family', 'spiritual', 'weekend'],
    title: { en: 'Assam & Kaziranga Sanctuary', hi: 'असम और काजीरंगा' },
    destination: 'Assam',
    location: { en: 'Guwahati · Kamakhya · Kaziranga · Majuli', hi: 'गुवाहाटी · कामाख्या · काजीरंगा · माजुली' },
    durationDays: 5,
    durationLabel: { en: '4 Nights / 5 Days', hi: '4 रातें / 5 दिन' },
    startingPrice: 16500,
    rating: 4.8,
    bestSeason: { en: 'Nov – Apr', hi: 'नवंबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Wildlife jeep safari in Kaziranga Assam', hi: 'काजीरंगा असम में वाइल्डलाइफ सफारी' },
    gallery: ['https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'One-Horned Rhino jeep safari in Kaziranga, Maa Kamakhya Darshan, and Brahmaputra cruise.',
      hi: 'काजीरंगा गैंडा सफारी, मां कामाख्या दर्शन और ब्रह्मपुत्र रिवर क्रूज।',
    },
    highlights: [
      { en: 'Kaziranga Elephant & Jeep Safari', hi: 'एलिफेंट व जीप सफारी' },
      { en: 'Maa Kamakhya Shakti Peeth visit', hi: 'मां कामाख्या मंदिर दर्शन' },
    ],
    itinerary: [
      { day: 1, title: { en: 'Guwahati & Kamakhya Temple', hi: 'कामाख्या दर्शन' }, description: { en: 'Temple visit & Brahmaputra sunset cruise.', hi: 'मंदिर दर्शन व क्रूज।' } },
      { day: 2, title: { en: 'Guwahati to Kaziranga', hi: 'काजीरंगा आगमन' }, description: { en: 'Drive to Kaziranga & Orchid Park.', hi: 'ऑर्किड पार्क व रिसॉर्ट।' } },
      { day: 3, title: { en: 'Kaziranga Safaris', hi: 'जंगल सफारी' }, description: { en: 'Morning Elephant Safari & afternoon Jeep Safari.', hi: 'एलिफेंट व जीप सफारी।' } },
      { day: 4, title: { en: 'Majuli / Tea Gardens', hi: 'माजुली द्वीप' }, description: { en: 'River island Satra visit.', hi: 'माजुली द्वीप भ्रमण।' } },
      { day: 5, title: { en: 'Guwahati Departure', hi: 'प्रस्थान' }, description: { en: 'Transfer to Guwahati Airport/Station.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights stay, breakfast, AC cab & 1 Jeep Safari', hi: '4 रातें होटल, नाश्ता, कैब व 1 जीप सफारी' }],
    exclusions: [{ en: 'Air/Train tickets and park camera fees', hi: 'टिकट व कैमरा शुल्क' }],
  },
  {
    slug: 'arunachal-tawang-trail',
    category: 'northeast',
    seasons: ['summer', 'winter'],
    themes: ['adventure', 'biking', 'spiritual'],
    title: { en: 'Arunachal — Tawang & Sela Pass', hi: 'अरुणाचल — तवांग व सेला पास' },
    destination: 'Arunachal Pradesh',
    location: { en: 'Dirang · Sela Pass · Tawang · Bumla', hi: 'दिरांग · सेला पास · तवांग · बुमला' },
    durationDays: 7,
    durationLabel: { en: '6 Nights / 7 Days', hi: '6 रातें / 7 दिन' },
    startingPrice: 24999,
    rating: 4.9,
    bestSeason: { en: 'Mar – Jun & Sep – Nov', hi: 'मार्च – जून व सितंबर – नवंबर' },
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Snowy Himalayan pass in Arunachal Pradesh', hi: 'अरुणाचल प्रदेश का सेला पास' },
    gallery: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Cross 13,700 ft Sela Pass to Tawang Monastery, Madhuri Lake & Nuranang Falls with ILP.',
      hi: 'सेला पास, तवांग मठ, माधुरी झील और नूरानांग झरना ILP परमिट सहित।',
    },
    highlights: [
      { en: 'ILP permit arranged end-to-end', hi: 'ILP परमिट सहायता शामिल' },
      { en: 'Tawang Monastery & Bumla excursion', hi: 'तवांग मठ व बुमला बॉर्डर' },
    ],
    itinerary: [
      { day: 1, title: { en: 'Guwahati to Bhalukpong', hi: 'भालुकपोंग' }, description: { en: 'Drive to Arunachal border.', hi: 'भालुकपोंग आगमन।' } },
      { day: 2, title: { en: 'Dirang Valley', hi: 'दिरांग घाटी' }, description: { en: 'Tipi Orchidarium & Sangti Valley.', hi: 'सांगती वैली।' } },
      { day: 3, title: { en: 'Sela Pass to Tawang', hi: 'तवांग आगमन' }, description: { en: 'Sela Lake, Jaswant Garh & Nuranang Falls.', hi: 'सेला पास व नूरानांग झरना।' } },
      { day: 4, title: { en: 'Bumla & Madhuri Lake', hi: 'बुमला व माधुरी झील' }, description: { en: 'High-altitude lake & border excursion.', hi: 'बुमला व माधुरी झील।' } },
      { day: 5, title: { en: 'Tawang Monastery to Bomdila', hi: 'बोमडिला' }, description: { en: 'Monastery visit & Bomdila transfer.', hi: 'तवांग मठ व बोमडिला।' } },
      { day: 6, title: { en: 'Bomdila to Guwahati', hi: 'गुवाहाटी वापसी' }, description: { en: 'Drive back to Guwahati.', hi: 'गुवाहाटी आगमन।' } },
      { day: 7, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport / Station drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '6 Nights stay, meals, SUV & ILP Permit', hi: '6 रातें होटल, भोजन, SUV व ILP' }],
    exclusions: [{ en: 'Bumla local union cab & flights', hi: 'बुमला लोकल कैब व फ्लाइट' }],
  },
  {
    slug: 'nagaland-hornbill-dzukou',
    category: 'northeast',
    seasons: ['winter', 'monsoon'],
    themes: ['adventure', 'biking'],
    title: { en: 'Nagaland — Kohima & Dzukou Valley', hi: 'नागालैंड — कोहिमा व जुकोउ वैली' },
    destination: 'Nagaland',
    location: { en: 'Dimapur · Kohima · Khonoma · Dzukou', hi: 'दीमापुर · कोहिमा · खोनोमा · जुकोउ' },
    durationDays: 5,
    durationLabel: { en: '4 Nights / 5 Days', hi: '4 रातें / 5 दिन' },
    startingPrice: 17999,
    rating: 4.8,
    bestSeason: { en: 'Oct – Mar', hi: 'अक्टूबर – मार्च' },
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Green ridges of Dzukou Valley Nagaland', hi: 'नागालैंड की जुकोउ घाटी' },
    gallery: ['https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Khonoma green village, Kisama Heritage Village, and Dzukou Valley ridge trek with ILP.',
      hi: 'खोनोमा ग्रीन विलेज, किसामा हेरिटेज और जुकोउ घाटी ट्रेक ILP सहित।',
    },
    highlights: [{ en: 'Dzukou Valley & Khonoma tour', hi: 'जुकोउ वैली व खोनोमा' }],
    itinerary: [
      { day: 1, title: { en: 'Dimapur to Kohima', hi: 'कोहिमा आगमन' }, description: { en: 'Arrival and transfer to Kohima.', hi: 'दीमापुर से कोहिमा।' } },
      { day: 2, title: { en: 'Khonoma & Kisama', hi: 'खोनोमा व किसामा' }, description: { en: 'Heritage village exploration.', hi: 'हेरिटेज गांव दर्शन।' } },
      { day: 3, title: { en: 'Dzukou Valley Hike', hi: 'जुकोउ वैली' }, description: { en: 'Day hike to Dzukou ridge.', hi: 'जुकोउ वैली ट्रेक।' } },
      { day: 4, title: { en: 'Kohima War Cemetery', hi: 'कोहिमा' }, description: { en: 'Memorial & craft market.', hi: 'स्मारक व बाजार।' } },
      { day: 5, title: { en: 'Dimapur Departure', hi: 'वापसी' }, description: { en: 'Drop at Dimapur.', hi: 'दीमापुर ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights stay, breakfast, cab & ILP', hi: '4 रातें ठहराव, नाश्ता, कैब व ILP' }],
    exclusions: [{ en: 'Flights/Trains & guide fees', hi: 'फ्लाइट/ट्रेन व गाइड शुल्क' }],
  },
  {
    slug: 'manipur-loktak-escape',
    category: 'northeast',
    seasons: ['winter', 'summer'],
    themes: ['family', 'weekend'],
    title: { en: 'Manipur — Imphal & Loktak Lake', hi: 'मणिपुर — इम्फाल व लोकटक झील' },
    destination: 'Manipur',
    location: { en: 'Imphal · Loktak Lake · Keibul Lamjao', hi: 'इम्फाल · लोकटक झील' },
    durationDays: 4,
    durationLabel: { en: '3 Nights / 4 Days', hi: '3 रातें / 4 दिन' },
    startingPrice: 14999,
    rating: 4.8,
    bestSeason: { en: 'Oct – Apr', hi: 'अक्टूबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Floating islands on Loktak Lake Manipur', hi: 'लोकटक झील मणिपुर' },
    gallery: ['https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'World’s only floating national park at Loktak Lake, Ima Keithel market & Kangla Fort.',
      hi: 'लोकटक झील का तैरता नेशनल पार्क, इमा कैथेल बाजार व कांगला किला।',
    },
    highlights: [{ en: 'Loktak Lake boating & Moirang INA', hi: 'लोकटक बोटिंग व मोइरांग' }],
    itinerary: [
      { day: 1, title: { en: 'Imphal Arrival', hi: 'इम्फाल आगमन' }, description: { en: 'Kangla Fort & Ima Keithel.', hi: 'कांगला किला व बाजार।' } },
      { day: 2, title: { en: 'Loktak & Keibul Lamjao', hi: 'लोकटक झील' }, description: { en: 'Boating & INA Memorial.', hi: 'बोटिंग व INA स्मारक।' } },
      { day: 3, title: { en: 'Andro Village', hi: 'आंद्रो गांव' }, description: { en: 'Heritage pottery village & temple.', hi: 'हेरिटेज गांव दर्शन।' } },
      { day: 4, title: { en: 'Departure', hi: 'वापसी' }, description: { en: 'Imphal Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '3 Nights hotel, breakfast & cab', hi: '3 रातें होटल, नाश्ता व कैब' }],
    exclusions: [{ en: 'Flights & boating fees', hi: 'फ्लाइट व बोटिंग' }],
  },
  {
    slug: 'tripura-royal-unakoti',
    category: 'northeast',
    seasons: ['winter'],
    themes: ['spiritual', 'family'],
    title: { en: 'Tripura — Agartala, Neermahal & Unakoti', hi: 'त्रिपुरा — अगरतला व उनाकोटी' },
    destination: 'Tripura',
    location: { en: 'Agartala · Neermahal · Unakoti', hi: 'अगरतला · नीरमहल · उनाकोटी' },
    durationDays: 4,
    durationLabel: { en: '3 Nights / 4 Days', hi: '3 रातें / 4 दिन' },
    startingPrice: 13999,
    rating: 4.8,
    bestSeason: { en: 'Oct – Mar', hi: 'अक्टूबर – मार्च' },
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Royal palace architecture in Tripura', hi: 'त्रिपुरा का शाही महल' },
    gallery: ['https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Ujjayanta Palace, Neermahal water palace, Mata Tripura Sundari Temple & Unakoti carvings.',
      hi: 'उज्जयंत पैलेस, नीरमहल, माता त्रिपुरा सुंदरी मंदिर और उनाकोटी दर्शन।',
    },
    highlights: [{ en: 'Neermahal Palace & Tripura Sundari', hi: 'नीरमहल व शक्तिपीठ दर्शन' }],
    itinerary: [
      { day: 1, title: { en: 'Agartala Arrival', hi: 'अगरतला' }, description: { en: 'Ujjayanta Palace & border ceremony.', hi: 'पैलेस व बॉर्डर।' } },
      { day: 2, title: { en: 'Neermahal & Udaipur', hi: 'नीरमहल' }, description: { en: 'Lake palace & temple darshan.', hi: 'नीरमहल व मंदिर।' } },
      { day: 3, title: { en: 'Unakoti', hi: 'उनाकोटी' }, description: { en: 'Ancient rock carvings.', hi: 'शैल मूर्तियां।' } },
      { day: 4, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '3 Nights hotel, breakfast & cab', hi: '3 रातें होटल, नाश्ता व कैब' }],
    exclusions: [{ en: 'Flights & monument tickets', hi: 'फ्लाइट व टिकट' }],
  },
  {
    slug: 'mizoram-aizawl-hills',
    category: 'northeast',
    seasons: ['winter', 'summer'],
    themes: ['weekend', 'adventure'],
    title: { en: 'Mizoram — Aizawl & Reiek Hills', hi: 'मिज़ोरम — आइजोल व रीक पहाड़ियां' },
    destination: 'Mizoram',
    location: { en: 'Aizawl · Reiek · Tamdil Lake', hi: 'आइजोल · रीक · तमदिल झील' },
    durationDays: 4,
    durationLabel: { en: '3 Nights / 4 Days', hi: '3 रातें / 4 दिन' },
    startingPrice: 15999,
    rating: 4.8,
    bestSeason: { en: 'Oct – Apr', hi: 'अक्टूबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Misty mountain ridge in Aizawl Mizoram', hi: 'आइजोल मिज़ोरम के पहाड़' },
    gallery: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Hilltop city Aizawl, Reiek heritage ridge trek & Vantawng Falls with ILP arranged.',
      hi: 'आइजोल शहर, रीक विलेज ट्रेक व वांटावंग झरना ILP परमिट सहित।',
    },
    highlights: [{ en: 'Reiek Peak & ILP included', hi: 'रीक पीक व ILP शामिल' }],
    itinerary: [
      { day: 1, title: { en: 'Lengpui to Aizawl', hi: 'आइजोल आगमन' }, description: { en: 'Pickup and city viewpoint.', hi: 'पिकअप व व्यू पॉइंट।' } },
      { day: 2, title: { en: 'Reiek Village & Trek', hi: 'रीक ट्रेक' }, description: { en: 'Mizo heritage village & peak.', hi: 'मिज़ो गांव व पहाड़ी।' } },
      { day: 3, title: { en: 'Tamdil & Vantawng Falls', hi: 'तमदिल झील' }, description: { en: 'Forest lake & waterfall.', hi: 'झील व झरना।' } },
      { day: 4, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Lengpui Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '3 Nights stay, breakfast, cab & ILP', hi: '3 रातें होटल, नाश्ता, कैब व ILP' }],
    exclusions: [{ en: 'Airfare & personal expenses', hi: 'फ्लाइट व व्यक्तिगत खर्च' }],
  },

  // ================= INDIA PACKAGES =================
  {
    slug: 'royal-rajasthan',
    category: 'india',
    recommended: true,
    seasons: ['winter', 'monsoon'],
    themes: ['family', 'luxury', 'weekend'],
    title: { en: 'Rajasthan Forts & Lakes', hi: 'राजस्थान — जयपुर व उदयपुर' },
    destination: 'Rajasthan',
    location: { en: 'Jaipur · Pushkar · Jodhpur · Udaipur', hi: 'जयपुर · पुष्कर · जोधपुर · उदयपुर' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 14500,
    rating: 4.9,
    bestSeason: { en: 'Oct – Mar', hi: 'अक्टूबर – मार्च' },
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Hawa Mahal and forts of Jaipur Rajasthan', hi: 'जयपुर राजस्थान का हवा महल' },
    gallery: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Amber Fort, Hawa Mahal, Mehrangarh Fort, and Udaipur lakes departing right from Gurugram.',
      hi: 'गुरुग्राम से आमेर किला, हवा महल, मेहरानगढ़ और उदयपुर की झीलें।',
    },
    highlights: [
      { en: 'Direct cab/train from Gurugram', hi: 'गुरुग्राम से सीधी कैब/ट्रेन' },
      { en: 'Lake Pichola sunset boat ride', hi: 'पिछोला झील बोटिंग' },
    ],
    itinerary: [
      { day: 1, title: { en: 'Gurugram to Jaipur', hi: 'जयपुर आगमन' }, description: { en: 'Drive/train to Jaipur & Chokhi Dhani.', hi: 'जयपुर आगमन।' } },
      { day: 2, title: { en: 'Jaipur Sightseeing', hi: 'जयपुर दर्शन' }, description: { en: 'Amber Fort, Hawa Mahal & City Palace.', hi: 'आमेर व हवा महल।' } },
      { day: 3, title: { en: 'Pushkar to Jodhpur', hi: 'पुष्कर व जोधपुर' }, description: { en: 'Pushkar Lake & Jodhpur check-in.', hi: 'पुष्कर व जोधपुर।' } },
      { day: 4, title: { en: 'Jodhpur to Udaipur', hi: 'जोधपुर से उदयपुर' }, description: { en: 'Mehrangarh Fort & drive to Udaipur.', hi: 'मेहरानगढ़ व उदयपुर।' } },
      { day: 5, title: { en: 'Udaipur City of Lakes', hi: 'उदयपुर' }, description: { en: 'City Palace & Lake Pichola.', hi: 'सिटी पैलेस व झील।' } },
      { day: 6, title: { en: 'Return Home', hi: 'वापसी' }, description: { en: 'Departure to Gurugram.', hi: 'गुरुग्राम वापसी।' } },
    ],
    inclusions: [{ en: '5 Nights hotels, breakfast & AC cab', hi: '5 रातें होटल, नाश्ता व कैब' }],
    exclusions: [{ en: 'Monument entries & lunch', hi: 'प्रवेश टिकट व लंच' }],
  },
  {
    slug: 'kerala-backwaters',
    category: 'india',
    recommended: true,
    seasons: ['winter', 'monsoon'],
    themes: ['family', 'honeymoon', 'luxury'],
    title: { en: 'Kerala Backwaters', hi: 'केरल बैकवाटर्स' },
    destination: 'Kerala',
    location: { en: 'Cochin · Munnar · Thekkady · Alleppey', hi: 'कोच्चि · मुन्नार · थेक्कडी · एलेप्पी' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 17500,
    rating: 4.9,
    bestSeason: { en: 'Sep – May', hi: 'सितंबर – मई' },
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Traditional houseboat on Kerala backwaters', hi: 'केरल बैकवाटर्स में हाउसबोट' },
    gallery: ['https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Munnar tea estates, Periyar spice hills, and an overnight Alleppey backwater houseboat.',
      hi: 'मुन्नार के चाय बागान, पेरियार व एलेप्पी में हाउसबोट प्रवास।',
    },
    highlights: [{ en: 'Overnight Alleppey Houseboat', hi: 'एलेप्पी हाउसबोट ठहराव' }],
    itinerary: [
      { day: 1, title: { en: 'Cochin to Munnar', hi: 'मुन्नार आगमन' }, description: { en: 'Waterfalls route to Munnar.', hi: 'मुन्नार यात्रा।' } },
      { day: 2, title: { en: 'Munnar Tour', hi: 'मुन्नार' }, description: { en: 'Tea Museum & Mattupetty Dam.', hi: 'टी म्यूजियम।' } },
      { day: 3, title: { en: 'Thekkady', hi: 'थेक्कडी' }, description: { en: 'Spice garden & Periyar cruise.', hi: 'मसाला बागान व बोटिंग।' } },
      { day: 4, title: { en: 'Alleppey Houseboat', hi: 'एलेप्पी हाउसबोट' }, description: { en: 'Backwater cruise with meals.', hi: 'हाउसबोट क्रूज।' } },
      { day: 5, title: { en: 'Fort Kochi', hi: 'कोच्चि' }, description: { en: 'Chinese fishing nets & Marine Drive.', hi: 'फोर्ट कोच्चि।' } },
      { day: 6, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights hotel + 1 Night houseboat & cab', hi: '4 रातें होटल + 1 रात हाउसबोट व कैब' }],
    exclusions: [{ en: 'Flights from Delhi', hi: 'फ्लाइट टिकट' }],
  },
  {
    slug: 'himachal-shimla-manali',
    category: 'india',
    seasons: ['summer', 'winter'],
    themes: ['family', 'honeymoon', 'weekend'],
    title: { en: 'Himachal — Shimla & Manali', hi: 'हिमाचल — शिमला व मनाली' },
    destination: 'Himachal Pradesh',
    location: { en: 'Gurugram · Shimla · Manali · Atal Tunnel', hi: 'गुरुग्राम · शिमला · मनाली · अटल टनल' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 12999,
    rating: 4.8,
    bestSeason: { en: 'Year-round', hi: 'साल भर' },
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Snowy mountains of Himachal Pradesh', hi: 'हिमाचल प्रदेश की बर्फीली वादियां' },
    gallery: ['https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Direct mountain trip from Gurugram covering Shimla Mall Road, Kufri, Solang & Atal Tunnel.',
      hi: 'गुरुग्राम से शिमला, कुफरी, सोलंग वैली व अटल टनल की यात्रा।',
    },
    highlights: [{ en: 'Doorstep cab/Volvo from Gurugram', hi: 'गुरुग्राम से कैब/वोल्वो' }],
    itinerary: [
      { day: 1, title: { en: 'Gurugram to Shimla', hi: 'शिमला' }, description: { en: 'Mall Road evening.', hi: 'मॉल रोड।' } },
      { day: 2, title: { en: 'Kufri', hi: 'कुफरी' }, description: { en: 'Kufri & Jakhoo Temple.', hi: 'कुफरी व मंदिर।' } },
      { day: 3, title: { en: 'Shimla to Manali', hi: 'मनाली' }, description: { en: 'Kullu Valley route.', hi: 'कुल्लू होते हुए मनाली।' } },
      { day: 4, title: { en: 'Solang & Atal Tunnel', hi: 'सोलंग व अटल टनल' }, description: { en: 'Snow valley excursion.', hi: 'सोलंग वैली।' } },
      { day: 5, title: { en: 'Manali Local', hi: 'मनाली' }, description: { en: 'Hadimba Temple & Vashisht.', hi: 'हडिम्बा मंदिर।' } },
      { day: 6, title: { en: 'Return to Gurugram', hi: 'वापसी' }, description: { en: 'Drive back home.', hi: 'गुरुग्राम वापसी।' } },
    ],
    inclusions: [{ en: '5 Nights hotels, breakfast, dinner & cab', hi: '5 रातें होटल, भोजन व कैब' }],
    exclusions: [{ en: 'Snow activities & Rohtang pass', hi: 'स्नो स्पोर्ट्स' }],
  },
  {
    slug: 'kashmir-paradise-tour',
    category: 'india',
    seasons: ['summer', 'winter'],
    themes: ['family', 'honeymoon', 'luxury'],
    title: { en: 'Kashmir — Srinagar & Gulmarg', hi: 'कश्मीर — श्रीनगर व गुलमर्ग' },
    destination: 'Kashmir',
    location: { en: 'Srinagar · Gulmarg · Pahalgam · Sonmarg', hi: 'श्रीनगर · गुलमर्ग · पहलगाम · सोनमर्ग' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 18500,
    rating: 4.9,
    bestSeason: { en: 'Year-round', hi: 'साल भर' },
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Dal Lake shikara boats in Srinagar Kashmir', hi: 'श्रीनगर की डल झील में शिकारा' },
    gallery: ['https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Dal Lake Shikara and houseboat stay, Gulmarg Gondola, Betaab Valley & Sonmarg meadows.',
      hi: 'डल झील शिकारा, हाउसबोट, गुलमर्ग गोंडोला, पहलगाम व सोनमर्ग।',
    },
    highlights: [{ en: 'Dal Lake Houseboat & Shikara', hi: 'डल झील हाउसबोट व शिकारा' }],
    itinerary: [
      { day: 1, title: { en: 'Srinagar & Dal Lake', hi: 'श्रीनगर' }, description: { en: 'Mughal Gardens & Shikara.', hi: 'मुगल गार्डन व शिकारा।' } },
      { day: 2, title: { en: 'Gulmarg', hi: 'गुलमर्ग' }, description: { en: 'Gondola Phase 1 & 2.', hi: 'गोंडोला राइड।' } },
      { day: 3, title: { en: 'Sonmarg', hi: 'सोनमर्ग' }, description: { en: 'Thajiwas glacier meadow.', hi: 'सोनमर्ग।' } },
      { day: 4, title: { en: 'Pahalgam', hi: 'पहलगाम' }, description: { en: 'Betaab & Aru Valleys.', hi: 'बेताब घाटी।' } },
      { day: 5, title: { en: 'Srinagar Houseboat', hi: 'हाउसबोट' }, description: { en: 'Houseboat stay.', hi: 'हाउसबोट।' } },
      { day: 6, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Srinagar Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights hotel + 1 Night houseboat, meals & cab', hi: 'होटल + हाउसबोट, भोजन व कैब' }],
    exclusions: [{ en: 'Airfare & Gondola tickets', hi: 'फ्लाइट व गोंडोला टिकट' }],
  },
  {
    slug: 'goa-beach-leisure',
    category: 'india',
    seasons: ['winter', 'monsoon'],
    themes: ['weekend', 'honeymoon', 'family'],
    title: { en: 'Goa Beach Getaway', hi: 'गोवा बीच गेटअवे' },
    destination: 'Goa',
    location: { en: 'North Goa · South Goa · Old Goa', hi: 'नॉर्थ गोवा · साउथ गोवा' },
    durationDays: 4,
    durationLabel: { en: '3 Nights / 4 Days', hi: '3 रातें / 4 दिन' },
    startingPrice: 11999,
    rating: 4.8,
    bestSeason: { en: 'Oct – Mar', hi: 'अक्टूबर – मार्च' },
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Golden beaches and palms in Goa', hi: 'गोवा का समुद्र तट' },
    gallery: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Fort Aguada, Baga, Old Goa heritage churches, and Mandovi river sunset cruise.',
      hi: 'फोर्ट अगुआडा, बागा बीच, ओल्ड गोवा और मंडोवी क्रूज।',
    },
    highlights: [{ en: 'North & South Goa tours', hi: 'नॉर्थ व साउथ गोवा' }],
    itinerary: [
      { day: 1, title: { en: 'Arrival', hi: 'आगमन' }, description: { en: 'Pickup & beach evening.', hi: 'बीच की सैर।' } },
      { day: 2, title: { en: 'North Goa', hi: 'नॉर्थ गोवा' }, description: { en: 'Forts & beaches.', hi: 'किले व बीच।' } },
      { day: 3, title: { en: 'South Goa', hi: 'साउथ गोवा' }, description: { en: 'Churches & cruise.', hi: 'चर्च व क्रूज।' } },
      { day: 4, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '3 Nights resort, breakfast & transfers', hi: '3 रातें रिसॉर्ट, नाश्ता व ट्रांसफर' }],
    exclusions: [{ en: 'Flights & water sports', hi: 'फ्लाइट व वॉटर स्पोर्ट्स' }],
  },
  {
    slug: 'andaman-island-escape',
    category: 'india',
    seasons: ['winter', 'summer'],
    themes: ['honeymoon', 'family', 'luxury'],
    title: { en: 'Andaman Islands — Port Blair & Havelock', hi: 'अंडमान द्वीप — हैवलॉक व पोर्ट ब्लेयर' },
    destination: 'Andaman',
    location: { en: 'Port Blair · Havelock · Neil Island', hi: 'पोर्ट ब्लेयर · हैवलॉक · नील द्वीप' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 24500,
    rating: 4.9,
    bestSeason: { en: 'Oct – May', hi: 'अक्टूबर – मई' },
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Turquoise tropical waters of Andaman Islands', hi: 'अंडमान द्वीप का नीला समुद्र' },
    gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Radhanagar Beach, Cellular Jail Light & Sound show, Elephant Beach & private ferry cruises.',
      hi: 'राधानगर बीच, सेलुलर जेल शो, एलिफेंट बीच व क्रूज फेरी।',
    },
    highlights: [{ en: 'Makruzz / Nautika ferry transfers included', hi: 'क्रूज फेरी टिकट शामिल' }],
    itinerary: [
      { day: 1, title: { en: 'Port Blair & Cellular Jail', hi: 'पोर्ट ब्लेयर' }, description: { en: 'Corbyn’s Cove & Light Show.', hi: 'सेलुलर जेल शो।' } },
      { day: 2, title: { en: 'Havelock & Radhanagar Beach', hi: 'हैवलॉक द्वीप' }, description: { en: 'Ferry to Havelock sunset.', hi: 'राधानगर बीच।' } },
      { day: 3, title: { en: 'Elephant Beach', hi: 'एलिफेंट बीच' }, description: { en: 'Snorkeling & coral reef.', hi: 'स्नॉर्कलिंग।' } },
      { day: 4, title: { en: 'Neil Island', hi: 'नील द्वीप' }, description: { en: 'Natural Bridge & Bharatpur.', hi: 'नेचुरल ब्रिज।' } },
      { day: 5, title: { en: 'Return to Port Blair', hi: 'पोर्ट ब्लेयर वापसी' }, description: { en: 'Shopping & leisure.', hi: 'शॉपिंग।' } },
      { day: 6, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '5 Nights resorts, breakfast, ferries & cabs', hi: '5 रातें रिसॉर्ट, नाश्ता, फेरी व कैब' }],
    exclusions: [{ en: 'Flights from Delhi', hi: 'फ्लाइट टिकट' }],
  },
  {
    slug: 'uttarakhand-nainital-corbett',
    category: 'india',
    seasons: ['summer', 'monsoon'],
    themes: ['family', 'weekend'],
    title: { en: 'Uttarakhand — Nainital & Jim Corbett', hi: 'उत्तराखंड — नैनीताल व जिम कॉर्बेट' },
    destination: 'Uttarakhand',
    location: { en: 'Gurugram · Nainital · Bhimtal · Corbett', hi: 'गुरुग्राम · नैनीताल · भीमताल · कॉर्बेट' },
    durationDays: 4,
    durationLabel: { en: '3 Nights / 4 Days', hi: '3 रातें / 4 दिन' },
    startingPrice: 10999,
    rating: 4.8,
    bestSeason: { en: 'Mar – Nov', hi: 'मार्च – नवंबर' },
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Mountain lakes and forests of Uttarakhand', hi: 'उत्तराखंड की झीलें व जंगल' },
    gallery: ['https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Weekend drive from Gurugram to Naini Lake, Kainchi Dham, Bhimtal & Corbett Jungle Safari.',
      hi: 'गुरुग्राम से नैनी झील, कैंची धाम, भीमताल और जिम कॉर्बेट सफारी।',
    },
    highlights: [{ en: 'Kainchi Dham & Corbett Safari option', hi: 'कैंची धाम व कॉर्बेट सफारी' }],
    itinerary: [
      { day: 1, title: { en: 'Gurugram to Nainital', hi: 'नैनीताल आगमन' }, description: { en: 'Naini Lake boating & Mall Road.', hi: 'नैनी झील।' } },
      { day: 2, title: { en: 'Lake Tour & Kainchi Dham', hi: 'कैंची धाम' }, description: { en: 'Bhimtal, Sattal & Neem Karoli Baba Ashram.', hi: 'भीमताल व कैंची धाम।' } },
      { day: 3, title: { en: 'Jim Corbett National Park', hi: 'जिम कॉर्बेट' }, description: { en: 'Resort stay & wildlife zone.', hi: 'रिसॉर्ट व सफारी।' } },
      { day: 4, title: { en: 'Safari & Return', hi: 'वापसी' }, description: { en: 'Morning safari & return to Gurugram.', hi: 'गुरुग्राम वापसी।' } },
    ],
    inclusions: [{ en: '3 Nights hotels, meals & private cab', hi: '3 रातें होटल, भोजन व कैब' }],
    exclusions: [{ en: 'Corbett Jeep permit charges', hi: 'जीप सफारी परमिट' }],
  },
  {
    slug: 'ladakh-leh-pangong',
    category: 'india',
    seasons: ['summer'],
    themes: ['adventure', 'biking'],
    title: { en: 'Ladakh — Leh, Nubra & Pangong Lake', hi: 'लद्दाख — लेह, नुब्रा व पैंगोंग झील' },
    destination: 'Ladakh',
    location: { en: 'Leh · Khardung La · Nubra · Pangong', hi: 'लेह · खारदुंग ला · नुब्रा · पैंगोंग' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 22999,
    rating: 4.9,
    bestSeason: { en: 'May – Sep', hi: 'मई – सितंबर' },
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'High mountain passes of Ladakh', hi: 'लद्दाख के ऊंचे पहाड़' },
    gallery: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Cross Khardung La to Nubra sand dunes, Diskit Monastery, and Pangong Tso blue waters.',
      hi: 'खारदुंग ला, नुब्रा वैली और नीली पैंगोंग झील की रोमांचक यात्रा।',
    },
    highlights: [{ en: 'SUV or Bike rental options available', hi: 'SUV या बाइक टूर विकल्प' }],
    itinerary: [
      { day: 1, title: { en: 'Leh Acclimatization', hi: 'लेह आगमन' }, description: { en: 'Rest, Shanti Stupa & Leh Market.', hi: 'शांति स्तूप।' } },
      { day: 2, title: { en: 'Sham Valley', hi: 'शाम वैली' }, description: { en: 'Magnetic Hill, Sangam & Hall of Fame.', hi: 'संगम व मैग्नेटिक हिल।' } },
      { day: 3, title: { en: 'Leh to Nubra Valley', hi: 'नुब्रा वैली' }, description: { en: 'Khardung La & Hunder dunes.', hi: 'खारदुंग ला व हुंडर।' } },
      { day: 4, title: { en: 'Nubra to Pangong Lake', hi: 'पैंगोंग झील' }, description: { en: 'Shyok route to Pangong Tso camp.', hi: 'पैंगोंग झील।' } },
      { day: 5, title: { en: 'Pangong to Leh', hi: 'लेह वापसी' }, description: { en: 'Chang La Pass & Thiksey Monastery.', hi: 'चांग ला व मठ।' } },
      { day: 6, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Leh Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '5 Nights hotels/camps, breakfast, dinner & permits', hi: '5 रातें ठहराव, भोजन व परमिट' }],
    exclusions: [{ en: 'Delhi–Leh flights & camel rides', hi: 'फ्लाइट टिकट' }],
  },
  {
    slug: 'char-dham-yatra',
    category: 'india',
    seasons: ['summer', 'monsoon'],
    themes: ['spiritual', 'family'],
    title: { en: 'Char Dham & Helicopter Darshan', hi: 'चार धाम व हेलीकॉप्टर दर्शन' },
    destination: 'Char Dham',
    location: { en: 'Haridwar · Yamunotri · Gangotri · Kedarnath · Badrinath', hi: 'हरिद्वार · यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ' },
    durationDays: 10,
    durationLabel: { en: '9 Nights / 10 Days', hi: '9 रातें / 10 दिन' },
    startingPrice: 26500,
    rating: 4.9,
    bestSeason: { en: 'May – Jun & Sep – Oct', hi: 'मई – जून व सितंबर – अक्टूबर' },
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Sacred Himalayan pilgrimage valleys of Uttarakhand', hi: 'चार धाम यात्रा के पवित्र हिमालय' },
    gallery: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Complete Char Dham registration at our CSC desk, senior-friendly pacing & Kedarnath heli guidance.',
      hi: 'हमारे CSC केंद्र पर यात्रा रजिस्ट्रेशन व केदारनाथ हेलीकॉप्टर सहायता सहित चार धाम यात्रा।',
    },
    highlights: [{ en: 'Yatra Registration done at our CSC desk', hi: 'CSC केंद्र पर यात्रा रजिस्ट्रेशन' }],
    itinerary: [
      { day: 1, title: { en: 'Gurugram to Haridwar & Barkot', hi: 'बड़कोट' }, description: { en: 'Drive to Barkot.', hi: 'हरिद्वार से बड़कोट।' } },
      { day: 2, title: { en: 'Yamunotri Dham', hi: 'यमुनोत्री' }, description: { en: 'Temple darshan.', hi: 'यमुनोत्री दर्शन।' } },
      { day: 3, title: { en: 'Uttarkashi', hi: 'उत्तरकाशी' }, description: { en: 'Vishwanath Temple.', hi: 'काशी विश्वनाथ।' } },
      { day: 4, title: { en: 'Gangotri Dham', hi: 'गंगोत्री' }, description: { en: 'Gangotri darshan.', hi: 'गंगोत्री दर्शन।' } },
      { day: 5, title: { en: 'Guptkashi', hi: 'गुप्तकाशी' }, description: { en: 'Drive along Mandakini.', hi: 'गुप्तकाशी।' } },
      { day: 6, title: { en: 'Kedarnath Dham', hi: 'केदारनाथ' }, description: { en: 'Baba Kedarnath Aarti.', hi: 'केदारनाथ दर्शन।' } },
      { day: 7, title: { en: 'Return to Guptkashi', hi: 'वापसी' }, description: { en: 'Descend to hotel.', hi: 'गुप्तकाशी।' } },
      { day: 8, title: { en: 'Badrinath Dham', hi: 'बद्रीनाथ' }, description: { en: 'Badrivishal Aarti.', hi: 'बद्रीनाथ दर्शन।' } },
      { day: 9, title: { en: 'Mana & Rudraprayag', hi: 'माणा व रुद्रप्रयाग' }, description: { en: 'Mana village visit.', hi: 'माणा गांव।' } },
      { day: 10, title: { en: 'Return to Gurugram', hi: 'गुरुग्राम वापसी' }, description: { en: 'Via Rishikesh.', hi: 'घर वापसी।' } },
    ],
    inclusions: [{ en: '9 Nights hotels, pure veg meals & SUV/Tempo', hi: '9 रातें होटल, शुद्ध शाकाहारी भोजन व वाहन' }],
    exclusions: [{ en: 'Helicopter, pony & palki', hi: 'हेलीकॉप्टर व खच्चर' }],
  },

  // ================= INTERNATIONAL PACKAGES =================
  {
    slug: 'thailand-getaway',
    category: 'international',
    recommended: true,
    seasons: ['winter', 'monsoon'],
    themes: ['family', 'honeymoon', 'weekend'],
    title: { en: 'Thailand Getaway', hi: 'थाईलैंड गेटअवे' },
    destination: 'Thailand',
    location: { en: 'Pattaya · Coral Island · Bangkok', hi: 'पटाया · कोरल आइलैंड · बैंकॉक' },
    durationDays: 5,
    durationLabel: { en: '4 Nights / 5 Days', hi: '4 रातें / 5 दिन' },
    startingPrice: 28999,
    rating: 4.8,
    bestSeason: { en: 'Nov – Apr', hi: 'नवंबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Temples and tropical coast of Thailand', hi: 'थाईलैंड के मंदिर व समुद्र तट' },
    gallery: ['https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Coral Island speedboat tour, Alcazar Show, Safari World & Bangkok temples from Delhi.',
      hi: 'कोरल आइलैंड, अल्काज़ार शो, सफारी वर्ल्ड व बैंकॉक मंदिर दिल्ली से।',
    },
    highlights: [{ en: 'Coral Island + Safari World included', hi: 'कोरल आइलैंड व सफारी वर्ल्ड' }],
    itinerary: [
      { day: 1, title: { en: 'Bangkok to Pattaya', hi: 'पटाया' }, description: { en: 'Pickup & Alcazar Show.', hi: 'अल्काज़ार शो।' } },
      { day: 2, title: { en: 'Coral Island', hi: 'कोरल आइलैंड' }, description: { en: 'Speedboat & Indian lunch.', hi: 'स्पीडबोट व लंच।' } },
      { day: 3, title: { en: 'Bangkok City Tour', hi: 'बैंकॉक' }, description: { en: 'Golden Buddha & Marble Temple.', hi: 'मंदिर दर्शन।' } },
      { day: 4, title: { en: 'Safari World', hi: 'सफारी वर्ल्ड' }, description: { en: 'Marine Park & Safari.', hi: 'सफारी पार्क।' } },
      { day: 5, title: { en: 'Return to Delhi', hi: 'दिल्ली वापसी' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights hotels, breakfast & guided tours', hi: '4 रातें होटल, नाश्ता व टूर' }],
    exclusions: [{ en: 'Delhi–Bangkok flights', hi: 'फ्लाइट टिकट' }],
  },
  {
    slug: 'dubai-desert-explorer',
    category: 'international',
    seasons: ['winter'],
    themes: ['family', 'luxury', 'honeymoon', 'weekend'],
    title: { en: 'Dubai Desert & Skyline Explorer', hi: 'दुबई डेजर्ट व स्काईलाइन' },
    destination: 'Dubai',
    location: { en: 'Dubai · Burj Khalifa · Abu Dhabi', hi: 'दुबई · बुर्ज खलीफा · अबू धाबी' },
    durationDays: 5,
    durationLabel: { en: '4 Nights / 5 Days', hi: '4 रातें / 5 दिन' },
    startingPrice: 36999,
    rating: 4.9,
    bestSeason: { en: 'Oct – Apr', hi: 'अक्टूबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Dubai skyline with Burj Khalifa at twilight', hi: 'दुबई स्काईलाइन व बुर्ज खलीफा' },
    gallery: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Burj Khalifa 124th floor, Desert Safari BBQ, Marina Dhow Cruise & BAPS Abu Dhabi Mandir.',
      hi: 'बुर्ज खलीफा, डेजर्ट सफारी BBQ, मरीना क्रूज व अबू धाबी हिंदू मंदिर।',
    },
    highlights: [{ en: 'UAE visa guidance + desert safari', hi: 'UAE वीज़ा व डेजर्ट सफारी' }],
    itinerary: [
      { day: 1, title: { en: 'Dubai & Marina Cruise', hi: 'मरीना क्रूज' }, description: { en: 'Dhow dinner cruise.', hi: 'डिनर क्रूज।' } },
      { day: 2, title: { en: 'City Tour & Burj Khalifa', hi: 'बुर्ज खलीफा' }, description: { en: 'Dubai Mall & At The Top.', hi: 'बुर्ज खलीफा।' } },
      { day: 3, title: { en: 'Desert Safari', hi: 'डेजर्ट सफारी' }, description: { en: '4x4 dune bashing & BBQ.', hi: 'सफारी व डिनर।' } },
      { day: 4, title: { en: 'Abu Dhabi', hi: 'अबू धाबी' }, description: { en: 'BAPS Mandir & Grand Mosque.', hi: 'मंदिर व मस्जिद।' } },
      { day: 5, title: { en: 'Departure', hi: 'वापसी' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights hotel, breakfast, safari & cruise', hi: '4 रातें होटल, नाश्ता, सफारी व क्रूज' }],
    exclusions: [{ en: 'Airfare & Tourism Dirham', hi: 'फ्लाइट व शुल्क' }],
  },
  {
    slug: 'bali-island-retreat',
    category: 'international',
    seasons: ['summer', 'monsoon'],
    themes: ['honeymoon', 'luxury', 'family'],
    title: { en: 'Bali — Ubud & Nusa Penida', hi: 'बाली — उबुद व नुसा पेनिडा' },
    destination: 'Bali',
    location: { en: 'Kuta · Ubud · Nusa Penida', hi: 'कूटा · उबुद · नुसा पेनिडा' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 32500,
    rating: 4.9,
    bestSeason: { en: 'Apr – Oct', hi: 'अप्रैल – अक्टूबर' },
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Ocean cliffs and temples of Bali', hi: 'बाली के समुद्र तट और मंदिर' },
    gallery: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Ubud Swing, Kintamani volcano view, Nusa Penida island cruise & Tanah Lot sunset.',
      hi: 'उबुद स्विंग, किन्तामनी, नुसा पेनिडा क्रूज व तनाह लोट सूर्यास्त।',
    },
    highlights: [{ en: 'Nusa Penida Island speedboat tour', hi: 'नुसा पेनिडा आइलैंड टूर' }],
    itinerary: [
      { day: 1, title: { en: 'Arrival', hi: 'आगमन' }, description: { en: 'Resort check-in.', hi: 'चेक-इन।' } },
      { day: 2, title: { en: 'Benoa & Uluwatu', hi: 'उलुवातु' }, description: { en: 'Water sports & Kecak dance.', hi: 'वॉटर स्पोर्ट्स।' } },
      { day: 3, title: { en: 'Nusa Penida', hi: 'नुसा पेनिडा' }, description: { en: 'Kelingking Beach trip.', hi: 'आइलैंड टूर।' } },
      { day: 4, title: { en: 'Ubud & Kintamani', hi: 'उबुद' }, description: { en: 'Volcano & Bali Swing.', hi: 'बाली स्विंग।' } },
      { day: 5, title: { en: 'Tanah Lot', hi: 'तानाह लोट' }, description: { en: 'Sea temple sunset.', hi: 'सूर्यास्त।' } },
      { day: 6, title: { en: 'Departure', hi: 'वापसी' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '5 Nights resort, breakfast & private cab', hi: '5 रातें रिसॉर्ट, नाश्ता व कैब' }],
    exclusions: [{ en: 'Flights & Visa on Arrival', hi: 'फ्लाइट व वीज़ा' }],
  },
  {
    slug: 'singapore-malaysia-family',
    category: 'international',
    seasons: ['summer', 'winter', 'monsoon'],
    themes: ['family', 'luxury'],
    title: { en: 'Singapore & Malaysia Twin Tour', hi: 'सिंगापुर व मलेशिया ट्विन टूर' },
    destination: 'Singapore & Malaysia',
    location: { en: 'Singapore · Sentosa · Kuala Lumpur · Genting', hi: 'सिंगापुर · सेंटोसा · कुआलालंपुर' },
    durationDays: 7,
    durationLabel: { en: '6 Nights / 7 Days', hi: '6 रातें / 7 दिन' },
    startingPrice: 54999,
    rating: 4.9,
    bestSeason: { en: 'Year-round', hi: 'साल भर' },
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Marina Bay skyline in Singapore', hi: 'सिंगापुर मरीना बे' },
    gallery: ['https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Universal Studios, Sentosa, Night Safari, Petronas Towers & Genting Highlands cable car.',
      hi: 'यूनिवर्सल स्टूडियोज, सेंटोसा, नाइट सफारी, पेट्रोनास टावर व गेंटिंग हाइलैंड्स।',
    },
    highlights: [{ en: 'Visa & Universal Studios included', hi: 'वीज़ा सहायता व यूनिवर्सल स्टूडियोज' }],
    itinerary: [
      { day: 1, title: { en: 'Singapore & Night Safari', hi: 'सिंगापुर' }, description: { en: 'Night Safari visit.', hi: 'नाइट सफारी।' } },
      { day: 2, title: { en: 'Sentosa Island', hi: 'सेंटोसा' }, description: { en: 'Cable Car & Wings of Time.', hi: 'केबल कार।' } },
      { day: 3, title: { en: 'Universal Studios', hi: 'यूनिवर्सल स्टूडियोज' }, description: { en: 'Full-day theme park.', hi: 'थीम पार्क।' } },
      { day: 4, title: { en: 'Coach to Kuala Lumpur', hi: 'कुआलालंपुर' }, description: { en: 'KL Tower & Petronas.', hi: 'पेट्रोनास टावर।' } },
      { day: 5, title: { en: 'Genting Highlands', hi: 'गेंटिंग' }, description: { en: 'Batu Caves & skyway.', hi: 'बाटू केव्स।' } },
      { day: 6, title: { en: 'Putrajaya Tour', hi: 'पुत्रजया' }, description: { en: 'City sights & shopping.', hi: 'शॉपिंग।' } },
      { day: 7, title: { en: 'Departure', hi: 'वापसी' }, description: { en: 'KL Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '6 Nights hotels, breakfast, attractions & transfers', hi: '6 रातें होटल, नाश्ता व टिकट' }],
    exclusions: [{ en: 'Airfare & visas', hi: 'फ्लाइट व वीज़ा' }],
  },
  {
    slug: 'vietnam-halong-hanoi',
    category: 'international',
    seasons: ['winter', 'summer'],
    themes: ['family', 'honeymoon', 'adventure'],
    title: { en: 'Vietnam — Hanoi, Ha Long & Da Nang', hi: 'वियतनाम — हनोई व हा लॉन्ग बे' },
    destination: 'Vietnam',
    location: { en: 'Hanoi · Ha Long Bay · Da Nang · Ba Na Hills', hi: 'हनोई · हा लॉन्ग बे · दा नांग' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 41999,
    rating: 4.8,
    bestSeason: { en: 'Oct – Apr', hi: 'अक्टूबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Limestone islands of Ha Long Bay Vietnam', hi: 'वियतनाम की हा लॉन्ग बे' },
    gallery: ['https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Ha Long Bay cruise, Hanoi Old Quarter, Golden Bridge at Ba Na Hills & Hoi An lantern town.',
      hi: 'हा लॉन्ग बे क्रूज, हनोई, गोल्डन ब्रिज बा ना हिल्स और होई एन।',
    },
    highlights: [{ en: 'Ha Long Bay day cruise & Golden Bridge', hi: 'हा लॉन्ग क्रूज व गोल्डन ब्रिज' }],
    itinerary: [
      { day: 1, title: { en: 'Hanoi Arrival', hi: 'हनोई' }, description: { en: 'Old Quarter & Hoan Kiem.', hi: 'हनोई शहर।' } },
      { day: 2, title: { en: 'Ha Long Bay Cruise', hi: 'हा लॉन्ग बे' }, description: { en: 'Limestone caves & kayaking.', hi: 'क्रूज।' } },
      { day: 3, title: { en: 'Fly to Da Nang', hi: 'दा नांग' }, description: { en: 'My Khe beach evening.', hi: 'दा नांग।' } },
      { day: 4, title: { en: 'Ba Na Hills Golden Bridge', hi: 'गोल्डन ब्रिज' }, description: { en: 'Cable car & French Village.', hi: 'बा ना हिल्स।' } },
      { day: 5, title: { en: 'Hoi An Ancient Town', hi: 'होई एन' }, description: { en: 'Coconut boat & lanterns.', hi: 'होई एन।' } },
      { day: 6, title: { en: 'Departure', hi: 'वापसी' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '5 Nights hotels, breakfast & cruises', hi: '5 रातें होटल, नाश्ता व क्रूज' }],
    exclusions: [{ en: 'International flights & e-Visa', hi: 'फ्लाइट व ई-वीज़ा' }],
  },
  {
    slug: 'nepal-kathmandu-pokhara',
    category: 'international',
    seasons: ['summer', 'winter'],
    themes: ['spiritual', 'family', 'weekend'],
    title: { en: 'Nepal — Kathmandu & Pokhara', hi: 'नेपाल — काठमांडू व पोखरा' },
    destination: 'Nepal',
    location: { en: 'Kathmandu · Pashupatinath · Pokhara · Sarangkot', hi: 'काठमांडू · पशुपतिनाथ · पोखरा' },
    durationDays: 5,
    durationLabel: { en: '4 Nights / 5 Days', hi: '4 रातें / 5 दिन' },
    startingPrice: 19999,
    rating: 4.9,
    bestSeason: { en: 'Sep – May', hi: 'सितंबर – मई' },
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Annapurna mountain panorama in Pokhara Nepal', hi: 'नेपाल के हिमालय पर्वत' },
    gallery: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Pashupatinath Temple, Swayambhunath, Phewa Lake boating & Annapurna sunrise (no passport needed for Indians with Voter ID).',
      hi: 'पशुपतिनाथ दर्शन, फेवा झील बोटिंग और अन्नपूर्णा सूर्योदय।',
    },
    highlights: [{ en: 'Pashupatinath Darshan & Sarangkot sunrise', hi: 'पशुपतिनाथ दर्शन' }],
    itinerary: [
      { day: 1, title: { en: 'Kathmandu Arrival', hi: 'काठमांडू' }, description: { en: 'Pashupatinath & Boudhanath.', hi: 'पशुपतिनाथ दर्शन।' } },
      { day: 2, title: { en: 'Drive to Pokhara', hi: 'पोखरा' }, description: { en: 'Manakamana cable car en route.', hi: 'पोखरा आगमन।' } },
      { day: 3, title: { en: 'Sarangkot & Pokhara', hi: 'सारंगकोट' }, description: { en: 'Sunrise & Phewa Lake boating.', hi: 'फेवा झील।' } },
      { day: 4, title: { en: 'Return to Kathmandu', hi: 'काठमांडू वापसी' }, description: { en: 'Swayambhunath & Thamel.', hi: 'स्वयंभूनाथ।' } },
      { day: 5, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '4 Nights hotels, breakfast & private cab', hi: '4 रातें होटल, नाश्ता व कैब' }],
    exclusions: [{ en: 'Delhi–Kathmandu flights', hi: 'फ्लाइट टिकट' }],
  },
  {
    slug: 'bhutan-paro-thimphu',
    category: 'international',
    seasons: ['summer', 'winter'],
    themes: ['family', 'spiritual', 'honeymoon'],
    title: { en: 'Bhutan — Thimphu, Punakha & Paro', hi: 'भूटान — थिम्फू, पुनाखा व पारो' },
    destination: 'Bhutan',
    location: { en: 'Bagdogra · Thimphu · Punakha · Paro Tiger’s Nest', hi: 'बागडोगरा · थिम्फू · पुनाखा · पारो' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 29500,
    rating: 4.9,
    bestSeason: { en: 'Mar – May & Sep – Nov', hi: 'मार्च – मई व सितंबर – नवंबर' },
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Himalayan valleys and monasteries of Bhutan', hi: 'भूटान की पहाड़ियां और मठ' },
    gallery: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Buddha Dordenma, Dochula Pass, Punakha Dzong & Paro Taktsang (Tiger’s Nest) hike.',
      hi: 'बुद्ध पॉइंट, दोचुला पास, पुनाखा ज़ोंग और पारो टाइगर्स नेस्ट।',
    },
    highlights: [{ en: 'Bhutan SDF & entry permits managed', hi: 'भूटान परमिट सहायता' }],
    itinerary: [
      { day: 1, title: { en: 'Phuentsholing / Paro to Thimphu', hi: 'थिम्फू' }, description: { en: 'Arrival & Tashichho Dzong.', hi: 'थिम्फू आगमन।' } },
      { day: 2, title: { en: 'Thimphu to Punakha', hi: 'पुनाखा' }, description: { en: 'Dochula 108 Chortens & Dzong.', hi: 'दोचुला पास।' } },
      { day: 3, title: { en: 'Punakha to Paro', hi: 'पारो' }, description: { en: 'Suspension bridge & Paro valley.', hi: 'पारो वैली।' } },
      { day: 4, title: { en: 'Tiger’s Nest Hike', hi: 'टाइगर्स नेस्ट' }, description: { en: 'Taktsang Monastery trek.', hi: 'ताकतसंग मठ।' } },
      { day: 5, title: { en: 'Chele La Pass / Return', hi: 'वापसी' }, description: { en: 'Scenic pass & descent.', hi: 'वापसी।' } },
      { day: 6, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport / NJP drop.', hi: 'प्रस्थान।' } },
    ],
    inclusions: [{ en: '5 Nights 3★ hotels, breakfast, dinner & cab', hi: '5 रातें होटल, भोजन व कैब' }],
    exclusions: [{ en: 'SDF fee & flights', hi: 'SDF शुल्क व फ्लाइट' }],
  },
  {
    slug: 'sri-lanka-scenic-tour',
    category: 'international',
    seasons: ['winter', 'monsoon'],
    themes: ['family', 'spiritual'],
    title: { en: 'Sri Lanka — Kandy, Nuwara Eliya & Bentota', hi: 'श्रीलंका — कैंडी, नुवारा एलिया व बेंटोटा' },
    destination: 'Sri Lanka',
    location: { en: 'Colombo · Kandy · Nuwara Eliya · Bentota', hi: 'कोलंबो · कैंडी · नुवारा एलिया · बेंटोटा' },
    durationDays: 6,
    durationLabel: { en: '5 Nights / 6 Days', hi: '5 रातें / 6 दिन' },
    startingPrice: 34999,
    rating: 4.8,
    bestSeason: { en: 'Dec – Apr', hi: 'दिसंबर – अप्रैल' },
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Coastal beaches and green hills of Sri Lanka', hi: 'श्रीलंका का तट व पहाड़' },
    gallery: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Temple of the Tooth, Seetha Amman Temple (Ramayana trail), tea country & Bentota beach.',
      hi: 'कैंडी मंदिर, सीता अम्मान मंदिर, चाय बागान और बेंटोटा बीच।',
    },
    highlights: [{ en: 'Ramayana trail & Bentota river safari', hi: 'रामायण सर्किट व बेंटोटा' }],
    itinerary: [
      { day: 1, title: { en: 'Colombo to Kandy', hi: 'कैंडी' }, description: { en: 'Pinnawala & Tooth Relic Temple.', hi: 'कैंडी मंदिर।' } },
      { day: 2, title: { en: 'Nuwara Eliya', hi: 'नुवारा एलिया' }, description: { en: 'Tea factory & Seetha Amman Temple.', hi: 'सीता मंदिर।' } },
      { day: 3, title: { en: 'Nuwara Eliya to Bentota', hi: 'बेंटोटा' }, description: { en: 'Coastal drive & Madu river.', hi: 'मादु नदी सफारी।' } },
      { day: 4, title: { en: 'Bentota Beach', hi: 'बेंटोटा बीच' }, description: { en: 'Turtle hatchery & beach leisure.', hi: 'बीच विश्राम।' } },
      { day: 5, title: { en: 'Colombo City Tour', hi: 'कोलंबो' }, description: { en: 'Galle Face & shopping.', hi: 'कोलंबो भ्रमण।' } },
      { day: 6, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '5 Nights hotels, breakfast & private vehicle', hi: '5 रातें होटल, नाश्ता व वाहन' }],
    exclusions: [{ en: 'Airfare & ETA visa', hi: 'फ्लाइट व वीज़ा' }],
  },
  {
    slug: 'europe-swiss-paris',
    category: 'international',
    seasons: ['summer'],
    themes: ['luxury', 'honeymoon', 'family'],
    title: { en: 'Europe Highlights — Paris & Switzerland', hi: 'यूरोप — पेरिस व स्विट्जरलैंड' },
    destination: 'Europe',
    location: { en: 'Paris · Lucerne · Mt. Titlis · Zurich', hi: 'पेरिस · ल्यूसर्न · माउंट टिट्लिस · ज्यूरिख' },
    durationDays: 8,
    durationLabel: { en: '7 Nights / 8 Days', hi: '7 रातें / 8 दिन' },
    startingPrice: 129999,
    rating: 4.9,
    bestSeason: { en: 'Apr – Sep', hi: 'अप्रैल – सितंबर' },
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Eiffel Tower skyline in Paris Europe', hi: 'पेरिस यूरोप का एफिल टावर' },
    gallery: ['https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Eiffel Tower, Seine River cruise, Swiss Alps Mt. Titlis cable car & Lucerne Lake.',
      hi: 'एफिल टावर, सीन क्रूज, स्विस आल्प्स माउंट टिट्लिस और ल्यूसर्न झील।',
    },
    highlights: [{ en: 'Schengen visa documentation assistance', hi: 'शेंगेन वीज़ा दस्तावेज़ सहायता' }],
    itinerary: [
      { day: 1, title: { en: 'Paris Arrival', hi: 'पेरिस' }, description: { en: 'Arrival & evening illumination.', hi: 'पेरिस आगमन।' } },
      { day: 2, title: { en: 'Paris City & Eiffel Tower', hi: 'एफिल टावर' }, description: { en: 'Eiffel 2nd level & Seine cruise.', hi: 'एफिल टावर व क्रूज।' } },
      { day: 3, title: { en: 'Disneyland / Louvre', hi: 'डिज्नीलैंड' }, description: { en: 'Optional Disneyland day.', hi: 'डिज्नीलैंड।' } },
      { day: 4, title: { en: 'Paris to Switzerland', hi: 'स्विट्जरलैंड' }, description: { en: 'Scenic drive / TGV to Lucerne.', hi: 'ल्यूसर्न आगमन।' } },
      { day: 5, title: { en: 'Mt. Titlis Excursion', hi: 'माउंट टिट्लिस' }, description: { en: 'Rotair cable car & Ice Flyer.', hi: 'माउंट टिट्लिस।' } },
      { day: 6, title: { en: 'Interlaken & Jungfrau', hi: 'इंटरलाकेन' }, description: { en: 'Alpine valley tour.', hi: 'आल्प्स भ्रमण।' } },
      { day: 7, title: { en: 'Rhine Falls & Zurich', hi: 'ज्यूरिख' }, description: { en: 'Rhine Falls & Zurich lake.', hi: 'राइन फॉल्स।' } },
      { day: 8, title: { en: 'Departure', hi: 'प्रस्थान' }, description: { en: 'Zurich Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '7 Nights 4★ hotels, breakfast, rail/coach & Mt. Titlis', hi: '7 रातें होटल, नाश्ता व टिट्लिस' }],
    exclusions: [{ en: 'Flights & Schengen visa fee', hi: 'फ्लाइट व वीज़ा शुल्क' }],
  },
  {
    slug: 'japan-tokyo-kyoto',
    category: 'international',
    seasons: ['summer', 'winter'],
    themes: ['luxury', 'family'],
    title: { en: 'Japan — Tokyo, Mt. Fuji & Kyoto', hi: 'जापान — टोक्यो, माउंट फूजी व क्योटो' },
    destination: 'Japan',
    location: { en: 'Tokyo · Mt. Fuji · Kyoto · Osaka', hi: 'टोक्यो · माउंट फूजी · क्योटो · ओसाका' },
    durationDays: 7,
    durationLabel: { en: '6 Nights / 7 Days', hi: '6 रातें / 7 दिन' },
    startingPrice: 139999,
    rating: 4.9,
    bestSeason: { en: 'Mar – May & Oct – Nov', hi: 'मार्च – मई व अक्टूबर – नवंबर' },
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    imageAlt: { en: 'Historic temples and mountain views in Kyoto Japan', hi: 'क्योटो जापान के मंदिर व पहाड़' },
    gallery: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80'],
    summary: {
      en: 'Bullet train ride, Mt. Fuji 5th Station, Senso-ji Temple, and Golden Pavilion Kyoto.',
      hi: 'बुलेट ट्रेन, माउंट फूजी, टोक्यो और क्योटो के ऐतिहासिक मंदिर।',
    },
    highlights: [{ en: 'Shinkansen Bullet Train experience', hi: 'शिंकानसेन बुलेट ट्रेन अनुभव' }],
    itinerary: [
      { day: 1, title: { en: 'Tokyo Arrival', hi: 'टोक्यो' }, description: { en: 'Airport transfer & Shinjuku.', hi: 'टोक्यो आगमन।' } },
      { day: 2, title: { en: 'Tokyo Sightseeing', hi: 'टोक्यो दर्शन' }, description: { en: 'Asakusa & Tokyo Skytree.', hi: 'टोक्यो स्काईट्री।' } },
      { day: 3, title: { en: 'Mt. Fuji & Hakone', hi: 'माउंट फूजी' }, description: { en: 'Mt. Fuji & Lake Ashi.', hi: 'माउंट फूजी।' } },
      { day: 4, title: { en: 'Bullet Train to Kyoto', hi: 'क्योटो' }, description: { en: 'Fushimi Inari & Kinkaku-ji.', hi: 'फुशिमी इनारी।' } },
      { day: 5, title: { en: 'Arashiyama & Nara', hi: 'नारा' }, description: { en: 'Bamboo Grove & Deer Park.', hi: 'बैम्बू ग्रोव।' } },
      { day: 6, title: { en: 'Osaka Castle', hi: 'ओसाका' }, description: { en: 'Osaka & Dotonbori.', hi: 'ओसाका।' } },
      { day: 7, title: { en: 'Departure', hi: 'वापसी' }, description: { en: 'Kansai Airport drop.', hi: 'एयरपोर्ट ड्रॉप।' } },
    ],
    inclusions: [{ en: '6 Nights hotels, breakfast, bullet train & tours', hi: '6 रातें होटल, नाश्ता व बुलेट ट्रेन' }],
    exclusions: [{ en: 'Airfare & Japan visa', hi: 'फ्लाइट व वीज़ा' }],
  },
];

export const TRENDING_INTERNATIONAL: DestinationTileItem[] = [
  {
    id: 'intl-thailand',
    name: { en: 'Thailand', hi: 'थाईलैंड' },
    startingPrice: 28999,
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/thailand-getaway',
  },
  {
    id: 'intl-dubai',
    name: { en: 'Dubai', hi: 'दुबई' },
    startingPrice: 36999,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/dubai-desert-explorer',
  },
  {
    id: 'intl-sg-my',
    name: { en: 'Singapore & Malaysia', hi: 'सिंगापुर व मलेशिया' },
    startingPrice: 54999,
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/singapore-malaysia-family',
  },
  {
    id: 'intl-bali',
    name: { en: 'Bali', hi: 'बाली' },
    startingPrice: 32500,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/bali-island-retreat',
  },
  {
    id: 'intl-vietnam',
    name: { en: 'Vietnam', hi: 'वियतनाम' },
    startingPrice: 41999,
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/vietnam-halong-hanoi',
  },
  {
    id: 'intl-europe',
    name: { en: 'Europe', hi: 'यूरोप' },
    startingPrice: 129999,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/europe-swiss-paris',
  },
];

export const TRENDING_INDIA_NORTHEAST: DestinationTileItem[] = [
  {
    id: 'ind-ne',
    name: { en: 'North East', hi: 'नॉर्थईस्ट भारत' },
    startingPrice: 13999,
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    href: '/north-east',
    highlighted: true,
    badge: { en: 'Specialist', hi: 'विशेषज्ञ' },
  },
  {
    id: 'ind-kashmir',
    name: { en: 'Kashmir', hi: 'कश्मीर' },
    startingPrice: 18500,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/kashmir-paradise-tour',
  },
  {
    id: 'ind-rajasthan',
    name: { en: 'Rajasthan', hi: 'राजस्थान' },
    startingPrice: 14500,
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/royal-rajasthan',
  },
  {
    id: 'ind-kerala',
    name: { en: 'Kerala', hi: 'केरल' },
    startingPrice: 17500,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/kerala-backwaters',
  },
  {
    id: 'ind-andaman',
    name: { en: 'Andaman', hi: 'अंडमान' },
    startingPrice: 24500,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/andaman-island-escape',
  },
  {
    id: 'ind-chardham',
    name: { en: 'Char Dham / Helicopter', hi: 'चार धाम / हेलीकॉप्टर' },
    startingPrice: 26500,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    href: '/holidays/char-dham-yatra',
  },
];

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: 'promo-ne-group',
    tag: { en: 'Seasonal Group Trips', hi: 'ग्रुप डिपार्चर' },
    title: { en: 'North East Special Group Departures', hi: 'नॉर्थईस्ट स्पेशल ग्रुप यात्रा' },
    subtitle: { en: 'Fixed departures from Delhi to Guwahati & Bagdogra with ILP included.', hi: 'दिल्ली से गुवाहाटी व बागडोगरा के लिए ILP सहित।' },
    ctaText: { en: 'View Departures', hi: 'पैकेज देखें' },
    href: '/north-east',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-early-bird',
    tag: { en: 'Save Ahead', hi: 'अर्ली बर्ड ऑफर' },
    title: { en: 'Early Bird Offers', hi: 'अर्ली बर्ड छूट' },
    subtitle: { en: 'Lock summer & winter airfares early on Kashmir, Sikkim & Bali.', hi: 'कश्मीर, सिक्किम व बाली के किराए पहले से सुरक्षित करें।' },
    ctaText: { en: 'Check Offers', hi: 'ऑफर देखें' },
    href: '/offers',
    image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-tickets',
    tag: { en: 'Instant Confirmation', hi: 'तुरंत बुकिंग' },
    title: { en: 'Book Flights and Trains Here', hi: 'फ्लाइट और ट्रेन यहीं बुक करें' },
    subtitle: { en: 'Authorized IRCTC rail & airline ticketing till 11:30 PM daily.', hi: 'रात 11:30 बजे तक अधिकृत टिकट सेवा।' },
    ctaText: { en: 'Book Tickets', hi: 'टिकट बुक करें' },
    href: '/flights',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-passport',
    tag: { en: 'CSC Support', hi: 'CSC सहायता' },
    title: { en: 'Passport and Visa Assistance', hi: 'पासपोर्ट व वीज़ा सहायता' },
    subtitle: { en: 'Fresh passport, renewal, PSK slot & tourist visa documentation.', hi: 'नया पासपोर्ट, रिन्यूअल व वीज़ा फॉर्म सहायता।' },
    ctaText: { en: 'See Checklist', hi: 'दस्तावेज़ देखें' },
    href: '/services#passport-services',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-honeymoon',
    tag: { en: 'Private Escapes', hi: 'कपल पैकेज' },
    title: { en: 'Honeymoon Deals', hi: 'हनीमून डील्स' },
    subtitle: { en: 'Handpicked boutique stays in Kerala, Bali, Andaman & Meghalaya.', hi: 'केरल, बाली, अंडमान व मेघालय के खास स्टे।' },
    ctaText: { en: 'Explore Deals', hi: 'पैकेज देखें' },
    href: '/honeymoon-packages',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-partner',
    tag: { en: 'Corporate & Groups', hi: 'कॉर्पोरेट व ग्रुप' },
    title: { en: 'Become a Travel Partner', hi: 'ट्रैवल पार्टनर बनें' },
    subtitle: { en: 'Group ticketing & corporate travel desk for Gurugram offices.', hi: 'गुरुग्राम ऑफिस व ग्रुप बुकिंग सहायता।' },
    ctaText: { en: 'Connect With Us', hi: 'संपर्क करें' },
    href: '/contact-us',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  },
];

export const TRAVEL_SERVICES: ServiceItem[] = [
  {
    id: 'flight-tickets',
    group: 'travel',
    iconName: 'Plane',
    title: { en: 'Flights', hi: 'फ्लाइट टिकट' },
    shortDesc: { en: 'Domestic and international air tickets with web check-in and seat guidance.', hi: 'वेब चेक-इन के साथ घरेलू व अंतरराष्ट्रीय फ्लाइट टिकट।' },
    fullDesc: { en: 'Transparent domestic and international airline bookings from Delhi (IGI) with special focus on Guwahati, Bagdogra, Shillong, Imphal, and Agartala routes.', hi: 'दिल्ली (IGI) से घरेलू व अंतरराष्ट्रीय फ्लाइट बुकिंग — गुवाहाटी, बागडोगरा व नॉर्थईस्ट रूट्स पर विशेष सहायता।' },
    href: '/flights',
    ctaLabel: { en: 'Check flights', hi: 'उपलब्धता देखें' },
    turnaround: { en: '5–10 mins', hi: '5–10 मिनट' },
    requiredDocs: [
      { en: 'Passenger full name matching Aadhaar or Passport', hi: 'आधार/पासपोर्ट के अनुसार नाम' },
      { en: 'Travel dates, route, mobile number & email', hi: 'तारीख, रूट, मोबाइल व ईमेल' },
    ],
    processSteps: [
      { en: 'Share route & dates at desk or WhatsApp', hi: 'व्हाट्सएप या काउंटर पर रूट बताएं' },
      { en: 'Pick best timing & net fare', hi: 'सही समय और किराया चुनें' },
      { en: 'Pay via UPI/Cash and collect PDF & print', hi: 'भुगतान कर तुरंत टिकट पाएं' },
    ],
  },
  {
    id: 'train-tickets',
    group: 'travel',
    iconName: 'TrainFront',
    title: { en: 'Trains (IRCTC)', hi: 'ट्रेन टिकट (IRCTC)' },
    shortDesc: { en: 'Authorized IRCTC e-ticketing, route checks, and printed slips.', hi: 'अधिकृत IRCTC रेलवे बुकिंग और प्रिंटेड टिकट।' },
    fullDesc: { en: 'Fast IRCTC bookings for Rajdhani, Shatabdi, Vande Bharat, and Northeast Express trains with alternate station checks.', hi: 'राजधानी, शताब्दी, वंदे भारत और एक्सप्रेस ट्रेनों के लिए अधिकृत IRCTC टिकट बुकिंग।' },
    href: '/trains',
    ctaLabel: { en: 'Check trains', hi: 'ट्रेन देखें' },
    turnaround: { en: '5–10 mins', hi: '5–10 मिनट' },
    requiredDocs: [
      { en: 'Passenger name, age, gender & berth preference', hi: 'नाम, उम्र, लिंग व बर्थ' },
      { en: 'Boarding/destination station & date', hi: 'स्टेशन व यात्रा तारीख' },
    ],
    processSteps: [
      { en: 'Provide destination & preferred train', hi: 'स्टेशन व ट्रेन बताएं' },
      { en: 'Verify seat availability on screen', hi: 'सीट उपलब्धता जांचें' },
      { en: 'Receive printed IRCTC slip & WhatsApp PDF', hi: 'प्रिंट व PDF टिकट पाएं' },
    ],
  },
  {
    id: 'bus-tickets',
    group: 'travel',
    iconName: 'Bus',
    title: { en: 'Buses', hi: 'बस टिकट' },
    shortDesc: { en: 'AC sleeper and Volvo buses from Gurugram and Delhi.', hi: 'गुरुग्राम व दिल्ली से AC स्लीपर और वोल्वो बस।' },
    fullDesc: { en: 'Book verified AC Volvo and sleeper buses from IFFCO Chowk, Rajiv Chowk, Sikanderpur, and Delhi ISBT.', hi: 'इफको चौक, राजीव चौक व सिकंदरपुर से AC वोल्वो और स्लीपर बस बुकिंग।' },
    href: '/buses',
    ctaLabel: { en: 'Check buses', hi: 'बस देखें' },
    turnaround: { en: '5 mins', hi: '5 मिनट' },
    requiredDocs: [
      { en: 'Passenger name, age & mobile number', hi: 'नाम, उम्र व मोबाइल नंबर' },
      { en: 'Boarding point & travel date', hi: 'बोर्डिंग पॉइंट व तारीख' },
    ],
    processSteps: [
      { en: 'Share city & boarding point', hi: 'शहर व बोर्डिंग पॉइंट बताएं' },
      { en: 'Choose bus operator & seat', hi: 'बस व सीट चुनें' },
      { en: 'Get M-ticket immediately', hi: 'तुरंत M-टिकट पाएं' },
    ],
  },
  {
    id: 'hotel-bookings',
    group: 'travel',
    iconName: 'Building2',
    title: { en: 'Hotels', hi: 'होटल बुकिंग' },
    shortDesc: { en: 'Verified family hotels, resorts, and homestays across India.', hi: 'पूरे भारत में सत्यापित होटल, रिसॉर्ट व होमस्टे।' },
    fullDesc: { en: 'Book vetted family-friendly hotels, resorts, and Northeast homestays with transparent meal plans and check-in support.', hi: 'पूरे भारत और नॉर्थईस्ट में परिवार के अनुकूल होटल, रिसॉर्ट और होमस्टे बुकिंग।' },
    href: '/holidays',
    ctaLabel: { en: 'Explore stays', hi: 'विकल्प देखें' },
    turnaround: { en: '10–15 mins', hi: '10–15 मिनट' },
    requiredDocs: [
      { en: 'Check-in/out dates, guest count & valid Govt ID', hi: 'चेक-इन तारीख व सरकारी आईडी' },
    ],
    processSteps: [
      { en: 'Share destination, dates & budget', hi: 'शहर, तारीख व बजट बताएं' },
      { en: 'Compare curated hotel options', hi: 'होटल विकल्प चुनें' },
      { en: 'Receive confirmed hotel voucher', hi: 'होटल वाउचर प्राप्त करें' },
    ],
  },
];

export const CSC_SERVICES: ServiceItem[] = [
  {
    id: 'passport-services',
    group: 'csc',
    iconName: 'BookOpenCheck',
    title: { en: 'Passport', hi: 'पासपोर्ट सेवाएं' },
    shortDesc: { en: 'New passport, renewal, Tatkal slots, and pre-verification.', hi: 'नया पासपोर्ट, रिन्यूअल व PSK अपॉइंटमेंट।' },
    fullDesc: { en: 'Complete CSC filing for Fresh Passports, Renewals, and PCC with PSK Gurugram appointment booking.', hi: 'नए पासपोर्ट, रिन्यूअल और PCC फॉर्म व PSK गुरुग्राम अपॉइंटमेंट सहायता।' },
    href: '/services#passport-services',
    ctaLabel: { en: 'Check Docs', hi: 'दस्तावेज़ देखें' },
    turnaround: { en: '20–30 mins', hi: '20–30 मिनट' },
    requiredDocs: [
      { en: 'Aadhaar Card & PAN Card', hi: 'आधार कार्ड व पैन कार्ड' },
      { en: '10th Marksheet / Birth Certificate & Address Proof', hi: '10वीं मार्कशीट / जन्म प्रमाण व पता प्रमाण' },
      { en: 'Old passport (for renewal)', hi: 'पुराना पासपोर्ट (रिन्यूअल हेतु)' },
    ],
    processSteps: [
      { en: 'Verify documents at our desk', hi: 'दस्तावेजों की जांच कराएं' },
      { en: 'Submit Passport Seva form & choose PSK date', hi: 'फॉर्म भरें व तारीख चुनें' },
      { en: 'Collect printed appointment receipt', hi: 'प्रिंटेड रसीद प्राप्त करें' },
    ],
  },
  {
    id: 'aadhaar-pan',
    group: 'csc',
    iconName: 'IdCard',
    title: { en: 'Aadhaar and PAN', hi: 'आधार व पैन कार्ड' },
    shortDesc: { en: 'New PAN, corrections, Aadhaar-PAN link & address update.', hi: 'नया पैन, सुधार, आधार-पैन लिंक व पता अपडेट।' },
    fullDesc: { en: 'Fast NSDL/UTIITSL PAN applications, corrections, reprints, Aadhaar-PAN linking, and address update guidance.', hi: 'नया पैन आवेदन, सुधार, आधार-पैन लिंकिंग और आधार पता अपडेट सहायता।' },
    href: '/services#aadhaar-pan',
    ctaLabel: { en: 'Check Docs', hi: 'दस्तावेज़ देखें' },
    turnaround: { en: '15–20 mins', hi: '15–20 मिनट' },
    requiredDocs: [
      { en: 'Aadhaar Card (with active OTP mobile)', hi: 'आधार कार्ड (चालू मोबाइल नंबर सहित)' },
      { en: '2 passport photos (printed on-site)', hi: '2 पासपोर्ट फोटो' },
    ],
    processSteps: [
      { en: 'Submit Aadhaar & supporting proof', hi: 'आधार व प्रमाण पत्र दें' },
      { en: 'Confirm form details on screen', hi: 'विवरण की पुष्टि करें' },
      { en: 'Collect acknowledgement slip', hi: 'रसीद प्राप्त करें' },
    ],
  },
  {
    id: 'electricity-bills',
    group: 'csc',
    iconName: 'Zap',
    title: { en: 'Bill Payments', hi: 'बिजली व बिल भुगतान' },
    shortDesc: { en: 'DHBVN electricity, water, gas, mobile & FASTag till 11:30 PM.', hi: 'DHBVN बिजली, पानी, गैस व फास्टैग रात 11:30 तक।' },
    fullDesc: { en: 'Instant Bharat BillPay (BBPS) payments for DHBVN electricity, MCG water, IGL gas, broadband, and FASTag with printed receipt.', hi: 'DHBVN बिजली, पानी, गैस, ब्रॉडबैंड और फास्टैग भुगतान आधिकारिक रसीद के साथ।' },
    href: '/services#electricity-bills',
    ctaLabel: { en: 'Pay at Desk', hi: 'जानकारी देखें' },
    turnaround: { en: '2 mins', hi: '2 मिनट' },
    requiredDocs: [
      { en: 'Account / Consumer Number or previous bill copy', hi: 'कंज्यूमर नंबर या पुराना बिल' },
    ],
    processSteps: [
      { en: 'Share consumer number', hi: 'कंज्यूमर नंबर बताएं' },
      { en: 'Confirm bill amount on screen', hi: 'राशि की जांच करें' },
      { en: 'Collect stamped BBPS receipt', hi: 'प्रिंटेड रसीद लें' },
    ],
  },
  {
    id: 'money-deposit',
    group: 'csc',
    iconName: 'IndianRupee',
    title: { en: 'Money Transfer / Deposit', hi: 'मनी ट्रांसफर व जमा' },
    shortDesc: { en: 'बिना किसी झंझट के पैसे जमा करें — DMT & AEPS cash service.', hi: 'बिना किसी झंझट के पैसे जमा करें — DMT व AEPS सेवा।' },
    fullDesc: { en: 'Safe domestic money transfer to any Indian bank account, Aadhaar biometric AEPS withdrawal, and printed receipts daily till 11:30 PM.', hi: 'किसी भी बैंक खाते में सुरक्षित पैसे भेजें/जमा करें और आधार AEPS से निकासी करें।' },
    href: '/services#money-deposit',
    ctaLabel: { en: 'Money Deposit Details', hi: 'मनी डिपॉजिट विवरण' },
    turnaround: { en: '2–5 mins', hi: '2–5 मिनट' },
    requiredDocs: [
      { en: 'Account Number & IFSC Code (or Aadhaar for AEPS)', hi: 'खाता नंबर व IFSC (या आधार)' },
      { en: 'Sender mobile number', hi: 'मोबाइल नंबर' },
    ],
    processSteps: [
      { en: 'Provide bank account & IFSC', hi: 'खाता विवरण दें' },
      { en: 'Verify beneficiary name on screen', hi: 'खाताधारक नाम जांचें' },
      { en: 'Complete transfer & take receipt', hi: 'रसीद प्राप्त करें' },
    ],
  },
  {
    id: 'photo-xerox-scan',
    group: 'csc',
    iconName: 'Printer',
    title: { en: 'Photo Print and Xerox', hi: 'फोटो प्रिंट व ज़ेरॉक्स' },
    shortDesc: { en: 'Passport/visa photos, colour prints, scanning & lamination.', hi: 'पासपोर्ट फोटो, प्रिंटआउट, स्कैनिंग व लैमिनेशन।' },
    fullDesc: { en: 'Instant passport & visa photos, fast Xerox, WhatsApp/Email document printing, high-DPI PDF scanning, and lamination.', hi: 'तुरंत पासपोर्ट/वीज़ा फोटो, ज़ेरॉक्स, व्हाट्सएप प्रिंट व PDF स्कैनिंग।' },
    href: '/services#photo-xerox-scan',
    ctaLabel: { en: 'Photo & Xerox Details', hi: 'फोटो व ज़ेरॉक्स विवरण' },
    turnaround: { en: '2–5 mins', hi: '2–5 मिनट' },
    requiredDocs: [
      { en: 'Original documents or soft copy via WhatsApp', hi: 'मूल दस्तावेज़ या व्हाट्सएप फाइल' },
    ],
    processSteps: [
      { en: 'Send file on WhatsApp or hand over paper', hi: 'व्हाट्सएप या काउंटर पर दें' },
      { en: 'Select print size or PDF format', hi: 'साइज बताएं' },
      { en: 'Collect clean prints in minutes', hi: 'मिनटों में प्रिंट लें' },
    ],
  },
  {
    id: 'laptop-software-help',
    group: 'csc',
    iconName: 'Laptop',
    title: { en: 'Software Help', hi: 'लैपटॉप सॉफ्टवेयर सहायता' },
    shortDesc: { en: 'Windows setup, drivers, antivirus & desktop software support.', hi: 'विंडोज़ सेटअप, ड्राइवर, एंटीवायरस व सॉफ्टवेयर सहायता।' },
    fullDesc: { en: 'Trusted software troubleshooting for laptops and desktops: OS setup, printer/Wi-Fi drivers, system tune-up, and office utilities.', hi: 'लैपटॉप व डेस्कटॉप के लिए OS सेटअप, ड्राइवर व सॉफ्टवेयर समाधान।' },
    href: '/services#laptop-software-help',
    ctaLabel: { en: 'Software Help Details', hi: 'सॉफ्टवेयर सहायता विवरण' },
    turnaround: { en: '1–3 hours', hi: '1–3 घंटे' },
    requiredDocs: [
      { en: 'Bring laptop/desktop unit with charger', hi: 'चार्जर सहित लैपटॉप लाएं' },
    ],
    processSteps: [
      { en: 'Describe software issue at counter', hi: 'समस्या बताएं' },
      { en: 'Confirm time & cost estimate', hi: 'अनुमानित समय जानें' },
      { en: 'Collect ready-to-use system', hi: 'सिस्टम वापस लें' },
    ],
  },
];

/**
 * ============================================================================
 * PLACEHOLDER GOOGLE REVIEWS — REPLACE WITH REAL GOOGLE REVIEWS
 * Note for owner: Replace these sample reviews with actual customer reviews
 * from your Google Business Profile.
 * ============================================================================
 */
export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Sharma',
    rating: 5,
    dateLabel: { en: 'Sample Google Review', hi: 'सैंपल गूगल रिव्यू' },
    serviceTag: { en: 'Meghalaya Package & Flights', hi: 'मेघालय टूर व फ्लाइट' },
    comment: {
      en: 'Booked our family Meghalaya tour and Guwahati flights here. Clear pricing, clean hotels, and prompt assistance even late in the evening.',
      hi: 'मेघालय टूर और गुवाहाटी फ्लाइट यहीं से बुक की। साफ कीमत, अच्छे होटल और देर शाम भी तुरंत सहायता मिली।',
    },
  },
  {
    id: 'rev-2',
    author: 'Priya Tamang',
    rating: 5,
    dateLabel: { en: 'Sample Google Review', hi: 'सैंपल गूगल रिव्यू' },
    serviceTag: { en: 'IRCTC Train & Money Deposit', hi: 'ट्रेन टिकट व मनी डिपॉजिट' },
    comment: {
      en: 'My trusted stop in Sikanderpur DLF Phase 1 for urgent NJP train tickets and sending money home without any hassle.',
      hi: 'सिकंदरपुर DLF फेज़ 1 में ट्रेन टिकट और बिना झंझट पैसे भेजने के लिए सबसे भरोसेमंद जगह।',
    },
  },
  {
    id: 'rev-3',
    author: 'Amitabh Verma',
    rating: 5,
    dateLabel: { en: 'Sample Google Review', hi: 'सैंपल गूगल रिव्यू' },
    serviceTag: { en: 'Passport & PAN Services', hi: 'पासपोर्ट व पैन सेवा' },
    comment: {
      en: 'Got my passport renewal form, PAN correction, and visa photos completed in 25 minutes. Every detail was checked carefully.',
      hi: 'मेरा पासपोर्ट रिन्यूअल, पैन सुधार और फोटो प्रिंट 25 मिनट में पूरा हो गया।',
    },
  },
  {
    id: 'rev-4',
    author: 'Neha Bisht',
    rating: 5,
    dateLabel: { en: 'Sample Google Review', hi: 'सैंपल गूगल रिव्यू' },
    serviceTag: { en: 'Electricity Bill & Laptop Help', hi: 'बिजली बिल व लैपटॉप' },
    comment: {
      en: 'Paid my DHBVN bill at 10:15 PM after office and got my laptop printer driver fixed on the same visit. Very dependable.',
      hi: 'ऑफिस के बाद रात 10:15 बजे बिजली बिल जमा किया और लैपटॉप ड्राइवर भी ठीक कराया।',
    },
  },
  {
    id: 'rev-5',
    author: 'Suresh Yadav',
    rating: 5,
    dateLabel: { en: 'Sample Google Review', hi: 'सैंपल गूगल रिव्यू' },
    serviceTag: { en: 'Bus Tickets & Xerox', hi: 'बस टिकट व ज़ेरॉक्स' },
    comment: {
      en: 'Booked sleeper bus tickets to Jaipur and printed documents straight from WhatsApp. Quick, polite, and fair charges.',
      hi: 'जयपुर के लिए बस टिकट और व्हाट्सएप से प्रिंटआउट तुरंत मिल गया।',
    },
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'best-places-north-east-winter',
    category: { en: 'North East Guide', hi: 'नॉर्थईस्ट गाइड' },
    readTime: { en: '4 min read', hi: '4 मिनट' },
    publishedAt: 'November 2026',
    title: {
      en: 'Best places to visit in North East in winter',
      hi: 'सर्दियों में नॉर्थईस्ट घूमने की बेहतरीन जगहें',
    },
    excerpt: {
      en: 'From crystal-clear Dawki waters in Meghalaya to Kaziranga jeep safaris and snowy Tawang, plan your winter route from Delhi.',
      hi: 'मेघालय की साफ डावकी नदी से लेकर काजीरंगा सफारी और बर्फीले तवांग तक की पूरी जानकारी।',
    },
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
    sections: [
      {
        heading: { en: '1. Meghalaya — Shillong, Sohra & Dawki', hi: '1. मेघालय — शिलॉन्ग व डावकी' },
        body: {
          en: 'Between October and March, the Umngot River at Dawki turns glass-clear, skies open up across Cherrapunji canyons, and trekking to the Nongriat Living Root Bridge is crisp and pleasant.',
          hi: 'अक्टूबर से मार्च के बीच डावकी की उमंगोट नदी कांच जैसी साफ हो जाती है और चेरापूंजी का मौसम बेहद सुहावना रहता है।',
        },
      },
      {
        heading: { en: '2. Assam — Kaziranga National Park', hi: '2. असम — काजीरंगा नेशनल पार्क' },
        body: {
          en: 'Winter is peak safari season in Kaziranga (November–April). Combine morning Elephant and afternoon Jeep safaris with Maa Kamakhya darshan in Guwahati.',
          hi: 'नवंबर से अप्रैल काजीरंगा सफारी का सबसे अच्छा समय है। गुवाहाटी में मां कामाख्या दर्शन के साथ इसे जोड़ें।',
        },
      },
      {
        heading: { en: '3. Sikkim & Arunachal Snow Trails', hi: '3. सिक्किम व अरुणाचल' },
        body: {
          en: 'Expect snow around Tsomgo Lake, Yumthang, and Sela Pass in Tawang. We arrange your Sikkim permits and Arunachal ILP ahead of departure from Gurugram.',
          hi: 'त्सोमगो झील और तवांग के सेला पास में बर्फ देखने का अवसर मिलता है। हम ILP परमिट की पूरी व्यवस्था करते हैं।',
        },
      },
    ],
  },
  {
    slug: 'how-to-book-tatkal-tickets',
    category: { en: 'Rail Travel Tips', hi: 'रेल यात्रा टिप्स' },
    readTime: { en: '3 min read', hi: '3 मिनट' },
    publishedAt: 'October 2026',
    title: {
      en: 'How to book Tatkal train tickets smoothly',
      hi: 'तत्काल ट्रेन टिकट आसानी से कैसे बुक करें',
    },
    excerpt: {
      en: 'Know exact AC and Sleeper Tatkal timings, ID rules, and smart alternate boarding stations from Delhi NCR.',
      hi: 'AC व स्लीपर तत्काल बुकिंग का सही समय, आईडी नियम और दिल्ली NCR के वैकल्पिक स्टेशन जानें।',
    },
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80',
    sections: [
      {
        heading: { en: 'Know the Official Opening Windows', hi: 'बुकिंग का सही समय' },
        body: {
          en: 'Tatkal booking opens one day before journey (excluding journey date): 10:00 AM IST for AC classes (1A/2A/3A/CC/3E) and 11:00 AM IST for Sleeper (SL).',
          hi: 'यात्रा से एक दिन पहले AC श्रेणी के लिए सुबह 10:00 बजे और स्लीपर के लिए सुबह 11:00 बजे तत्काल बुकिंग खुलती है।',
        },
      },
      {
        heading: { en: 'Keep Passenger Details & ID Ready', hi: 'यात्री विवरण तैयार रखें' },
        body: {
          en: 'Share exact passenger name (matching Aadhaar/PAN), age, gender, and berth preference with us in advance so we can process without typos.',
          hi: 'आधार/पैन के अनुसार नाम, उम्र और बर्थ प्राथमिकता पहले से तैयार रखें ताकि गलती न हो।',
        },
      },
    ],
  },
  {
    slug: 'documents-needed-for-passport',
    category: { en: 'CSC & Passport Guide', hi: 'CSC व पासपोर्ट गाइड' },
    readTime: { en: '3 min read', hi: '3 मिनट' },
    publishedAt: 'September 2026',
    title: {
      en: 'Documents needed for a new Passport or Renewal',
      hi: 'नए पासपोर्ट या रिन्यूअल के लिए जरूरी दस्तावेज़',
    },
    excerpt: {
      en: 'A practical checklist for Gurugram residents so your PSK appointment goes through on the first visit.',
      hi: 'गुरुग्राम निवासियों के लिए पासपोर्ट आवेदन की पूरी दस्तावेज़ सूची।',
    },
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
    sections: [
      {
        heading: { en: 'Core Identity & Date of Birth Proofs', hi: 'पहचान व जन्मतिथि प्रमाण' },
        body: {
          en: 'Carry original Aadhaar Card, PAN Card, and Date of Birth proof (10th Marksheet for Non-ECR category or Municipal Birth Certificate).',
          hi: 'मूल आधार कार्ड, पैन कार्ड और जन्मतिथि के लिए 10वीं की मार्कशीट या जन्म प्रमाण पत्र साथ रखें।',
        },
      },
      {
        heading: { en: 'Address Proof in Gurugram', hi: 'गुरुग्राम में पता प्रमाण' },
        body: {
          en: 'Registered Rent Agreement, Bank Passbook with photo (nationalized/scheduled bank), or recent Electricity/Gas bill works well. Visit our Sikanderpur CSC desk for a pre-check.',
          hi: 'रजिस्टर्ड रेंट एग्रीमेंट, फोटो सहित बैंक पासबुक या बिजली बिल मान्य है। सिकंदरपुर CSC केंद्र पर पूर्व जांच कराएं।',
        },
      },
    ],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    iconName: 'ShieldCheck' as const,
    title: { en: 'Trusted Local Advisor', hi: 'भरोसेमंद स्थानीय सलाहकार' },
    desc: { en: '4.9★ rated across 329 Google reviews in Sikanderpur, DLF Phase 1.', hi: '329 गूगल रिव्यूज़ के साथ 4.9★ रेटिंग।' },
  },
  {
    iconName: 'Clock' as const,
    title: { en: 'Responsive Support', hi: 'तुरंत सहायता' },
    desc: { en: 'Open daily until 11:30 PM on phone, WhatsApp, and in-store.', hi: 'रात 11:30 बजे तक फोन, व्हाट्सएप व केंद्र पर उपलब्ध।' },
  },
  {
    iconName: 'Compass' as const,
    title: { en: 'Memorable Experiences', hi: 'यादगार अनुभव' },
    desc: { en: 'Tailored North East, India, and international holidays.', hi: 'नॉर्थईस्ट, भारत व विदेश के कस्टम पैकेज।' },
  },
  {
    iconName: 'Layers' as const,
    title: { en: 'Ease Under One Roof', hi: 'एक ही छत के नीचे सुविधा' },
    desc: { en: 'Travel tickets paired with Passport, PAN, bills & money deposit.', hi: 'टिकट के साथ पासपोर्ट, पैन, बिल व मनी डिपॉजिट।' },
  },
  {
    iconName: 'Network' as const,
    title: { en: 'Recognised & Connected', hi: 'मजबूत नेटवर्क' },
    desc: { en: 'Authorized CSC desk with trusted North East & India partners.', hi: 'अधिकृत CSC केंद्र व भरोसेमंद स्थानीय सहयोगी।' },
  },
];

export const SEO_QUICK_LINKS = {
  domesticPackages: [
    { label: 'Meghalaya Tour Packages', href: '/holidays/magical-meghalaya' },
    { label: 'Sikkim & Darjeeling Holidays', href: '/holidays/sikkim-darjeeling-delight' },
    { label: 'Assam & Kaziranga Safari', href: '/holidays/kaziranga-wildlife-escape' },
    { label: 'Arunachal Tawang Packages', href: '/holidays/arunachal-tawang-trail' },
    { label: 'Kashmir Family Tours', href: '/holidays/kashmir-paradise-tour' },
    { label: 'Royal Rajasthan Packages', href: '/holidays/royal-rajasthan' },
    { label: 'Kerala Backwaters Holidays', href: '/holidays/kerala-backwaters' },
    { label: 'Himachal Shimla Manali', href: '/holidays/himachal-shimla-manali' },
    { label: 'Andaman Island Packages', href: '/holidays/andaman-island-escape' },
    { label: 'Char Dham Yatra from Delhi', href: '/holidays/char-dham-yatra' },
  ],
  internationalPackages: [
    { label: 'Thailand Bangkok Pattaya', href: '/holidays/thailand-getaway' },
    { label: 'Dubai Burj Khalifa Packages', href: '/holidays/dubai-desert-explorer' },
    { label: 'Bali Honeymoon Packages', href: '/holidays/bali-island-retreat' },
    { label: 'Singapore & Malaysia Tours', href: '/holidays/singapore-malaysia-family' },
    { label: 'Vietnam Ha Long Bay', href: '/holidays/vietnam-halong-hanoi' },
    { label: 'Nepal Kathmandu Pokhara', href: '/holidays/nepal-kathmandu-pokhara' },
    { label: 'Bhutan Paro Thimphu', href: '/holidays/bhutan-paro-thimphu' },
    { label: 'Sri Lanka Ramayana Trail', href: '/holidays/sri-lanka-scenic-tour' },
    { label: 'Europe Paris & Switzerland', href: '/holidays/europe-swiss-paris' },
    { label: 'Japan Tokyo & Kyoto', href: '/holidays/japan-tokyo-kyoto' },
  ],
  popularRoutes: [
    { label: 'Delhi to Guwahati Flights', href: '/flights' },
    { label: 'Delhi to Bagdogra Flights', href: '/flights' },
    { label: 'Delhi to Dibrugarh Flights', href: '/flights' },
    { label: 'Delhi to Imphal Flights', href: '/flights' },
    { label: 'Delhi to Shillong Connections', href: '/flights' },
    { label: 'New Delhi to NJP Rajdhani Trains', href: '/trains' },
    { label: 'New Delhi to Guwahati Express', href: '/trains' },
    { label: 'Delhi to Dubai Return Flights', href: '/flights' },
    { label: 'Delhi to Bangkok Return Flights', href: '/flights' },
    { label: 'Gurugram to Jaipur / Manali Volvo', href: '/buses' },
  ],
};

export const FAQS: FaqItem[] = [
  {
    id: 'faq-book',
    question: {
      en: 'How can I book a holiday package, flight, or train ticket?',
      hi: 'टूर पैकेज, फ्लाइट या ट्रेन टिकट कैसे बुक करें?',
    },
    answer: {
      en: 'Use any search or enquiry form on this website to send your details on WhatsApp (088262 19776), or visit our desk near Govt Primary School, Sikanderpur, DLF Phase 1, Sector 26, Gurugram until 11:30 PM.',
      hi: 'वेबसाइट के किसी भी फॉर्म से व्हाट्सएप (088262 19776) पर विवरण भेजें या रात 11:30 बजे तक सिकंदरपुर, DLF फेज़ 1 केंद्र पर पधारें।',
    },
  },
  {
    id: 'faq-passport',
    question: {
      en: 'What documents are required for Passport and PAN services?',
      hi: 'पासपोर्ट और पैन सेवाओं के लिए क्या दस्तावेज़ चाहिए?',
    },
    answer: {
      en: 'Carry original Aadhaar Card, PAN Card, Date of Birth proof (10th Marksheet or Birth Certificate), and Gurugram address proof (Rent Agreement, Bank Passbook, or Utility Bill).',
      hi: 'मूल आधार कार्ड, पैन कार्ड, 10वीं मार्कशीट/जन्म प्रमाण पत्र और गुरुग्राम पता प्रमाण (रेंट एग्रीमेंट/पासबुक/बिल) साथ लाएं।',
    },
  },
  {
    id: 'faq-ilp',
    question: {
      en: 'Do you arrange Inner Line Permits (ILP) for North East packages?',
      hi: 'क्या आप नॉर्थईस्ट यात्रा के लिए ILP परमिट की व्यवस्था करते हैं?',
    },
    answer: {
      en: 'Yes. We arrange Inner Line Permits for Arunachal Pradesh, Nagaland, and Mizoram along with protected area permits for Sikkim.',
      hi: 'हाँ। हम अरुणाचल प्रदेश, नागालैंड, मिज़ोरम के ILP और सिक्किम के परमिट की व्यवस्था करते हैं।',
    },
  },
  {
    id: 'faq-hours',
    question: {
      en: 'Are you open late in the evening for urgent tickets or money deposits?',
      hi: 'क्या रात में टिकट या पैसे जमा करने के लिए केंद्र खुला रहता है?',
    },
    answer: {
      en: `Yes, we are open all 7 days from ${OPENING_TIME_DISPLAY.en} until ${CLOSING_TIME_DISPLAY.en} for bookings, bill payments, money deposits, Xerox, and prints.`,
      hi: `जी हाँ, हम प्रतिदिन ${OPENING_TIME_DISPLAY.hi} से ${CLOSING_TIME_DISPLAY.hi} तक खुले रहते हैं।`,
    },
  },
];

export const ABOUT_DATA = {
  headline: {
    en: 'Your Trusted Travel & CSC Partner in Sikanderpur, Gurugram',
    hi: 'सिकंदरपुर, गुरुग्राम में आपका भरोसेमंद ट्रैवल व CSC पार्टनर',
  },
  story: {
    en: [
      'Located near Govt Primary School in Sikanderpur, DLF Phase 1, Sector 26, Gurugram, Ben Northeast Tour and Travel (CSC Center) serves families, professionals, and travellers with reliable ticketing, customized holidays, and Common Service Center (CSC) documentation.',
      'Our team specializes in North East India itineraries—covering Meghalaya, Sikkim, Assam, Arunachal Pradesh, Nagaland, Manipur, Tripura, and Mizoram—alongside classic Indian and international holidays.',
      'To support working professionals and urgent travel needs, we stay open daily until 11:30 PM for flight/rail reservations, utility bills, money deposits, passport guidance, and printing.',
    ],
    hi: [
      'सिकंदरपुर, DLF फेज़ 1, सेक्टर 26, गुरुग्राम में गवर्नमेंट प्राइमरी स्कूल के पास स्थित Ben Northeast Tour and Travel (CSC Center) यात्रा टिकट, कस्टम टूर पैकेज और सरकारी डिजिटल सेवाओं का विश्वसनीय केंद्र है।',
      'हम मेघालय, सिक्किम, असम, अरुणाचल, नागालैंड, मणिपुर, त्रिपुरा और मिज़ोरम सहित संपूर्ण भारत व अंतरराष्ट्रीय यात्राओं के विशेषज्ञ हैं।',
      'कामकाजी लोगों की सुविधा के लिए हम प्रतिदिन रात 11:30 बजे तक सेवा प्रदान करते हैं।',
    ],
  },
};
