import type { Metadata } from 'next';
import HolidaysClient from './HolidaysClient';
import { HolidayTheme, Season } from '@/data/site';

export const metadata: Metadata = {
  title: 'Holidays — North East, India and International Journeys',
  description:
    'Browse customizable North East, India and international tour packages from Delhi NCR and Gurugram.',
};

export default function HolidaysPage({
  searchParams,
}: {
  searchParams?: { theme?: string; season?: string };
}) {
  const validThemes = [
    'family',
    'honeymoon',
    'spiritual',
    'luxury',
    'adventure',
    'weekend',
    'biking',
  ];
  const validSeasons = ['winter', 'summer', 'monsoon'];

  const initialTheme =
    searchParams?.theme && validThemes.includes(searchParams.theme)
      ? (searchParams.theme as HolidayTheme)
      : 'all';

  const initialSeason =
    searchParams?.season && validSeasons.includes(searchParams.season)
      ? (searchParams.season as Season)
      : 'all';

  return <HolidaysClient initialTheme={initialTheme} initialSeason={initialSeason} />;
}
