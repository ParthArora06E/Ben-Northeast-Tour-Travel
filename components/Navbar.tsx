'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { MEGA_MENU_DATA, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { useUI } from '@/lib/ui-context';
import OpenStatusBadge from '@/components/OpenStatusBadge';

const MegaMenuPanel = dynamic(() => import('@/components/MegaMenuPanel'), { ssr: false });

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, tr } = useLanguage();
  const { openLeadPopup } = useUI();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileHolidaysOpen, setMobileHolidaysOpen] = useState(true);

  const hoverTimerRef = useRef<number | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const el = drawerRef.current;
    const focusables = el?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      } else if (e.key === 'Tab' && focusables && focusables.length > 0) {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleMegaEnter = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => setMegaOpen(true), 120);
  };

  const handleMegaLeave = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-surface/95 backdrop-blur-md border-b border-line transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_4px_20px_rgba(14,23,38,0.06)]' : ''
        }`}
      >
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3">
          {/* Left: Crisp Architectural Monogram + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-lg"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-lg bg-ink text-white flex flex-col items-center justify-center shrink-0 relative overflow-hidden"
            >
              <span className="font-serif text-sm leading-none tracking-tight">BN</span>
              <span className="w-4 h-[2px] bg-accent mt-0.5 rounded-full" />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="font-serif text-[17px] sm:text-[19px] leading-tight tracking-tight text-ink font-medium truncate">
                Ben Northeast
              </span>
              <span className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-stone truncate">
                Tour &amp; Travel · CSC
              </span>
            </span>
          </Link>

        {/* Center: Clean 6-link corporate navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          <div
            className="relative"
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((o) => !o)}
              aria-expanded={megaOpen}
              className={`min-h-[44px] inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                pathname?.startsWith('/holidays') || pathname?.startsWith('/north-east')
                  ? 'text-accent-text'
                  : 'text-ink hover:text-accent-text'
              }`}
            >
              <span>{lang === 'en' ? 'Holidays' : 'पैकेज'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.6}
              />
            </button>
          </div>

          <Link
            href="/flights"
            className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
              isActive('/flights') ? 'text-accent-text' : 'text-ink hover:text-accent-text'
            }`}
          >
            {lang === 'en' ? 'Flights' : 'फ्लाइट'}
          </Link>

          <Link
            href="/trains"
            className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
              isActive('/trains') ? 'text-accent-text' : 'text-ink hover:text-accent-text'
            }`}
          >
            {lang === 'en' ? 'Trains' : 'ट्रेन'}
          </Link>

          <Link
            href="/buses"
            className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
              isActive('/buses') ? 'text-accent-text' : 'text-ink hover:text-accent-text'
            }`}
          >
            {lang === 'en' ? 'Buses' : 'बस'}
          </Link>

          <Link
            href="/services"
            className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
              isActive('/services') ? 'text-accent-text' : 'text-ink hover:text-accent-text'
            }`}
          >
            {lang === 'en' ? 'CSC Center' : 'CSC सेवाएं'}
          </Link>

          <Link
            href="/contact-us"
            className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
              isActive('/contact-us') ? 'text-accent-text' : 'text-ink hover:text-accent-text'
            }`}
          >
            {lang === 'en' ? 'Contact' : 'संपर्क'}
          </Link>
        </nav>

        {/* Right: Status badge (2xl), Phone, Segmented EN/HI toggle & Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden xl:block">
            <OpenStatusBadge theme="light" showDetail={false} />
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-2 text-sm font-medium text-ink hover:text-accent-text transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-accent-text" strokeWidth={1.75} />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-md border border-line bg-paper p-0.5 text-[11px] sm:text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-[4px] transition-colors ${
                lang === 'en' ? 'bg-surface text-ink shadow-sm' : 'text-stone hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-2 py-1 rounded-[4px] transition-colors ${
                lang === 'hi' ? 'bg-surface text-ink shadow-sm' : 'text-stone hover:text-ink'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={() => openLeadPopup()}
            className="hidden md:inline-flex h-10 px-4 rounded-lg bg-ink text-white text-xs sm:text-sm font-medium items-center gap-1.5 hover:bg-indigoDeep transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
          >
            <span>{lang === 'en' ? 'Plan Trip' : 'संपर्क करें'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>

          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 rounded-lg border border-line bg-paper text-ink flex items-center justify-center shrink-0"
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

        {/* Desktop Mega Menu */}
        {megaOpen && (
          <div
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
            className="hidden lg:block absolute top-full inset-x-0 bg-surface border-b border-line shadow-[0_18px_40px_rgba(14,23,38,0.08)]"
          >
            <MegaMenuPanel onNavigate={() => setMegaOpen(false)} />
          </div>
        )}
      </header>

      {/* Mobile & Tablet Drawer — rendered outside <header> so backdrop-filter never clips fixed inset-0 */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 h-[100dvh] z-[70] flex justify-end">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 h-[100dvh] bg-ink/50"
          />

          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="relative z-10 w-[88%] max-w-sm h-[100dvh] bg-surface text-ink flex flex-col shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-line shrink-0 bg-surface">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-md bg-ink text-white flex flex-col items-center justify-center shrink-0"
                >
                  <span className="font-serif text-xs leading-none">BN</span>
                  <span className="w-3.5 h-[1.5px] bg-accent mt-0.5 rounded-full" />
                </span>
                <div className="min-w-0">
                  <span className="block font-serif text-base font-medium text-ink leading-tight truncate">
                    Ben Northeast
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.1em] text-stone truncate">
                    {lang === 'en' ? 'Open till 11:30 PM' : 'रात 11:30 बजे तक'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                  className="min-h-[40px] px-3 rounded-lg border border-line bg-paper text-xs font-medium text-ink"
                >
                  {lang === 'en' ? 'हिंदी' : 'EN'}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-11 h-11 rounded-lg border border-line bg-paper flex items-center justify-center text-ink"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Scrollable Navigation Links */}
            <div className="flex-1 overflow-y-auto overscroll-contain divide-y divide-line px-5 py-2">
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => setMobileHolidaysOpen((o) => !o)}
                  aria-expanded={mobileHolidaysOpen}
                  className="w-full min-h-[48px] flex items-center justify-between text-base font-medium text-ink"
                >
                  <span>{lang === 'en' ? 'Holidays & Tours' : 'हॉलिडे पैकेज'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileHolidaysOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.6}
                  />
                </button>

                {mobileHolidaysOpen && (
                  <div className="mt-1 mb-2 pl-3 space-y-1 border-l border-line">
                    <Link
                      href="/north-east"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center min-h-[42px] text-sm font-medium text-accent-text"
                    >
                      {lang === 'en' ? 'All North East Tours' : 'सभी नॉर्थईस्ट टूर'}
                    </Link>
                    {MEGA_MENU_DATA.indiaLinks.slice(0, 4).map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center min-h-[40px] text-sm text-stone hover:text-ink"
                      >
                        {tr(l.label)}
                      </Link>
                    ))}
                    <Link
                      href="/international-tour-packages"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center min-h-[40px] text-sm text-stone hover:text-ink"
                    >
                      {lang === 'en' ? 'International Journeys' : 'अंतरराष्ट्रीय यात्राएं'}
                    </Link>
                    <Link
                      href="/holidays"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center min-h-[42px] text-sm font-semibold text-ink"
                    >
                      {lang === 'en' ? 'Browse all packages →' : 'सभी पैकेज देखें →'}
                    </Link>
                  </div>
                )}
              </div>

              {[
                { label: lang === 'en' ? 'Flight Booking' : 'फ्लाइट टिकट', href: '/flights' },
                { label: lang === 'en' ? 'Train Booking (IRCTC)' : 'ट्रेन टिकट (IRCTC)', href: '/trains' },
                { label: lang === 'en' ? 'Bus Tickets' : 'बस टिकट', href: '/buses' },
                { label: lang === 'en' ? 'CSC Center & Documents' : 'CSC सेवाएं और दस्तावेज़', href: '/services' },
                { label: lang === 'en' ? 'Reviews (329+)' : 'रिव्यूज़ (329+)', href: '/testimonials' },
                { label: lang === 'en' ? 'Travel Briefings' : 'यात्रा लेख', href: '/blog' },
                { label: lang === 'en' ? 'About Us' : 'हमारे बारे में', href: '/about-us' },
                { label: lang === 'en' ? 'Contact Desk' : 'संपर्क करें', href: '/contact-us' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between min-h-[48px] text-[15px] font-medium text-ink"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-stone shrink-0" strokeWidth={1.6} />
                </Link>
              ))}
            </div>

            {/* Sticky Drawer Actions */}
            <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-line bg-paper space-y-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openLeadPopup();
                }}
                className="w-full h-12 rounded-xl bg-accent text-ink text-sm font-semibold hover:bg-accent-hover transition-colors"
              >
                {lang === 'en' ? 'Plan a trip or enquiry' : 'पूछताछ भेजें'}
              </button>
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full h-11 rounded-xl border border-ink bg-surface text-sm font-medium text-ink flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-accent-text" strokeWidth={1.7} />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
