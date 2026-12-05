import type { Metadata } from 'next';
import OffersClient from './OffersClient';

export const metadata: Metadata = {
  title: 'Offers & Seasonal Travel Deals',
  description:
    'Explore North East group departures, early-bird holiday deals, honeymoon specials, and flight/train booking offers at Ben Northeast Tour and Travel, Gurugram.',
};

export default function OffersPage() {
  return <OffersClient />;
}
