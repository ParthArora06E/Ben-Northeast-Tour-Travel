import {
  BilingualText,
  CLOSING_TIME_24H,
  CLOSING_TIME_DISPLAY,
  Lang,
  OPENING_TIME_24H,
  OPENING_TIME_DISPLAY,
  SITE_CONFIG,
} from '@/data/site';

export function t(text: BilingualText, lang: Lang): string {
  return text[lang];
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export interface ShopOpenStatus {
  isOpen: boolean;
  istTimeString: string;
  label: BilingualText;
  detail: BilingualText;
}

/**
 * Computes whether Ben Northeast Tour and Travel (CSC Center) is currently open
 * based on live Asia/Kolkata (IST) time and the configurable OPENING_TIME_24H / CLOSING_TIME_24H.
 */
export function getShopOpenStatus(now: Date = new Date()): ShopOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const ist24 = formatter.format(now); // e.g. "22:34"
  const [hStr, mStr] = ist24.split(':');
  const h = Number(hStr) || 0;
  const m = Number(mStr) || 0;
  const currentMinutes = h * 60 + m;

  const openMinutes = parseMinutes(OPENING_TIME_24H);
  const closeMinutes = parseMinutes(CLOSING_TIME_24H);

  const isOpen = currentMinutes >= openMinutes && currentMinutes <= closeMinutes;

  const display12h = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  return {
    isOpen,
    istTimeString: display12h,
    label: isOpen
      ? { en: 'Open Now', hi: 'अभी खुला है' }
      : { en: 'Closed Now', hi: 'अभी बंद है' },
    detail: isOpen
      ? {
          en: `Open till ${CLOSING_TIME_DISPLAY.en} IST`,
          hi: `${CLOSING_TIME_DISPLAY.hi} तक खुला है`,
        }
      : {
          en: `Opens at ${OPENING_TIME_DISPLAY.en} IST`,
          hi: `${OPENING_TIME_DISPLAY.hi} खुलेगा`,
        },
  };
}
