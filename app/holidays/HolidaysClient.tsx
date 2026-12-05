'use client';

import React, { useMemo, useState } from 'react';
import { BilingualText, HOLIDAY_PACKAGES, HolidayTheme, Season } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import PackageCard from '@/components/PackageCard';

interface HolidaysClientProps {
  initialCategory?: 'all' | 'northeast' | 'india' | 'international';
  initialTheme?: 'all' | HolidayTheme;
  initialSeason?: 'all' | Season;
  eyebrow?: BilingualText;
  heading?: BilingualText;
  subtitle?: BilingualText;
}

export default function HolidaysClient({
  initialCategory = 'all',
  initialTheme = 'all',
  initialSeason = 'all',
  eyebrow = { en: 'Itineraries', hi: 'यात्रा कार्यक्रम' },
  heading = {
    en: 'North East, India and International',
    hi: 'नॉर्थईस्ट, भारत और अंतरराष्ट्रीय यात्राएं',
  },
  subtitle = {
    en: 'Filter by region, duration, season and budget. Every itinerary can be tailored from Delhi and Gurugram.',
    hi: 'क्षेत्र, अवधि, मौसम और बजट के अनुसार चुनें।',
  },
}: HolidaysClientProps) {
  const { lang, tr } = useLanguage();

  const [category, setCategory] = useState<'all' | 'northeast' | 'india' | 'international'>(
    initialCategory
  );
  const [seasonFilter, setSeasonFilter] = useState<'all' | Season>(initialSeason);
  const [durationFilter, setDurationFilter] = useState<'all' | 'short' | 'medium' | 'long'>('all');
  const [budgetFilter, setBudgetFilter] = useState<'all' | 'under20' | '20to40' | 'above40'>('all');
  const [themeFilter, setThemeFilter] = useState<'all' | HolidayTheme>(initialTheme);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'duration'>(
    'recommended'
  );
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = HOLIDAY_PACKAGES.filter((pkg) => {
      if (category !== 'all' && pkg.category !== category) return false;
      if (seasonFilter !== 'all' && !pkg.seasons.includes(seasonFilter)) return false;
      if (themeFilter !== 'all' && !pkg.themes.includes(themeFilter)) return false;

      if (durationFilter === 'short' && pkg.durationDays > 4) return false;
      if (durationFilter === 'medium' && (pkg.durationDays < 5 || pkg.durationDays > 6)) return false;
      if (durationFilter === 'long' && pkg.durationDays < 7) return false;

      if (budgetFilter === 'under20' && pkg.startingPrice >= 20000) return false;
      if (budgetFilter === '20to40' && (pkg.startingPrice < 20000 || pkg.startingPrice > 40000))
        return false;
      if (budgetFilter === 'above40' && pkg.startingPrice <= 40000) return false;

      if (!q) return true;
      return (
        pkg.title.en.toLowerCase().includes(q) ||
        pkg.title.hi.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.location.en.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    if (sortBy === 'duration') return [...list].sort((a, b) => a.durationDays - b.durationDays);
    return list;
  }, [category, seasonFilter, durationFilter, budgetFilter, themeFilter, sortBy, query]);

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16 lg:pb-20">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">{tr(eyebrow)}</p>
          <h1 className="font-serif editorial-h1 text-white max-w-3xl">{tr(heading)}</h1>
          <p className="mt-4 max-w-[56ch] text-base text-white/80 leading-relaxed">
            {tr(subtitle)}
          </p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Quiet Filter Row */}
        <div className="rounded-panel bg-surface border border-line p-5 mb-10 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-2 floating-field">
              <input
                id="holiday-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder=" "
                className="floating-input"
              />
              <label htmlFor="holiday-search" className="floating-label">
                {lang === 'en' ? 'Search destination' : 'गंतव्य खोजें'}
              </label>
            </div>

            <div className="floating-field">
              <select
                id="filter-region"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as 'all' | 'northeast' | 'india' | 'international')
                }
                className="floating-input floating-select"
              >
                <option value="all">{lang === 'en' ? 'All regions' : 'सभी क्षेत्र'}</option>
                <option value="northeast">{lang === 'en' ? 'North East' : 'नॉर्थईस्ट'}</option>
                <option value="india">{lang === 'en' ? 'India' : 'भारत'}</option>
                <option value="international">{lang === 'en' ? 'International' : 'अंतरराष्ट्रीय'}</option>
              </select>
              <label htmlFor="filter-region" className="floating-label">
                {lang === 'en' ? 'Region' : 'क्षेत्र'}
              </label>
            </div>

            <div className="floating-field">
              <select
                id="filter-season"
                value={seasonFilter}
                onChange={(e) => setSeasonFilter(e.target.value as 'all' | Season)}
                className="floating-input floating-select"
              >
                <option value="all">{lang === 'en' ? 'All seasons' : 'सभी मौसम'}</option>
                <option value="winter">{lang === 'en' ? 'Winter' : 'सर्दी'}</option>
                <option value="summer">{lang === 'en' ? 'Summer' : 'गर्मी'}</option>
                <option value="monsoon">{lang === 'en' ? 'Monsoon' : 'मानसून'}</option>
              </select>
              <label htmlFor="filter-season" className="floating-label">
                {lang === 'en' ? 'Season' : 'मौसम'}
              </label>
            </div>

            <div className="floating-field">
              <select
                id="filter-budget"
                value={budgetFilter}
                onChange={(e) =>
                  setBudgetFilter(e.target.value as 'all' | 'under20' | '20to40' | 'above40')
                }
                className="floating-input floating-select"
              >
                <option value="all">{lang === 'en' ? 'Any budget' : 'कोई भी बजट'}</option>
                <option value="under20">{lang === 'en' ? 'Under ₹20,000' : '₹20,000 से कम'}</option>
                <option value="20to40">₹20,000 – ₹40,000</option>
                <option value="above40">{lang === 'en' ? 'Above ₹40,000' : '₹40,000 से अधिक'}</option>
              </select>
              <label htmlFor="filter-budget" className="floating-label">
                {lang === 'en' ? 'Budget' : 'बजट'}
              </label>
            </div>

            <div className="floating-field">
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'recommended' | 'price-asc' | 'price-desc' | 'duration'
                  )
                }
                className="floating-input floating-select"
              >
                <option value="recommended">{lang === 'en' ? 'Featured' : 'प्रमुख'}</option>
                <option value="price-asc">{lang === 'en' ? 'Price: low to high' : 'कम कीमत'}</option>
                <option value="price-desc">{lang === 'en' ? 'Price: high to low' : 'अधिक कीमत'}</option>
                <option value="duration">{lang === 'en' ? 'Shortest duration' : 'कम दिन'}</option>
              </select>
              <label htmlFor="filter-sort" className="floating-label">
                {lang === 'en' ? 'Sort' : 'क्रम'}
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-line">
            <span className="eyebrow text-stone mr-2">
              {lang === 'en' ? 'Theme' : 'थीम'}
            </span>
            {(
              [
                ['all', 'All'],
                ['family', 'Family'],
                ['honeymoon', 'Honeymoon'],
                ['spiritual', 'Spiritual'],
                ['luxury', 'Luxury'],
                ['adventure', 'Adventure'],
                ['weekend', 'Short Getaway'],
                ['biking', 'Bike Tours'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setThemeFilter(id)}
                className={`min-h-[36px] px-3.5 rounded-full text-xs font-medium border transition-colors ${
                  themeFilter === id
                    ? 'bg-ink text-white border-ink'
                    : 'bg-paper text-stone border-line hover:border-ink hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-stone mb-6">
          {lang === 'en'
            ? `${filtered.length} journey${filtered.length === 1 ? '' : 's'} shown`
            : `${filtered.length} यात्राएं उपलब्ध`}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-panel bg-surface border border-line p-12 text-center space-y-4">
            <p className="font-serif text-2xl text-ink">
              {lang === 'en' ? 'No itineraries matched these filters.' : 'कोई यात्रा नहीं मिली।'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSeasonFilter('all');
                setDurationFilter('all');
                setBudgetFilter('all');
                setThemeFilter('all');
                setQuery('');
              }}
              className="h-[52px] px-7 rounded-full bg-ink text-white text-sm font-medium"
            >
              {lang === 'en' ? 'Reset filters' : 'फ़िल्टर रीसेट करें'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((pkg, idx) => (
              <PackageCard key={pkg.slug} pkg={pkg} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
