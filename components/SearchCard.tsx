'use client';

import React, { useState } from 'react';
import { ArrowRight, Bus, FileCheck, LucideIcon, Luggage, Plane, TrainFront } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';

type DeskMode = 'holidays' | 'flights' | 'trains' | 'buses' | 'csc';

const CSC_OPTIONS = [
  { en: 'Passport New / Renewal Assistance', hi: 'पासपोर्ट आवेदन / नवीनीकरण सहायता' },
  { en: 'Aadhaar / PAN Related Services', hi: 'आधार / पैन कार्ड सेवाएं' },
  { en: 'Electricity & Utility Bill Payment', hi: 'बिजली बिल भुगतान' },
  { en: 'Money Deposit (बिना किसी झंझट के पैसे जमा करें)', hi: 'बिना किसी झंझट के पैसे जमा करें' },
  { en: 'Passport Photo Print, Xerox & Scanning', hi: 'फोटो प्रिंट, ज़ेरॉक्स व स्कैनिंग' },
  { en: 'Desktop & Laptop Software Support', hi: 'कंप्यूटर व लैपटॉप सॉफ्टवेयर सहायता' },
];

export default function SearchCard({ variant = 'workbench' }: { variant?: 'glass' | 'solid' | 'workbench' }) {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<DeskMode>('holidays');

  // Shared clean controlled fields so switching service tabs feels instant & smooth
  const [field1, setField1] = useState('Delhi / Gurugram');
  const [field2, setField2] = useState('');
  const [date, setDate] = useState('');
  const [extra, setExtra] = useState('2 Travellers');
  const [cscTopic, setCscTopic] = useState(CSC_OPTIONS[0].en);
  const [errorMsg, setErrorMsg] = useState('');
  const [notice, setNotice] = useState('');

  const tabs: { id: DeskMode; label: { en: string; hi: string }; icon: LucideIcon }[] = [
    { id: 'holidays', label: { en: 'Holidays', hi: 'हॉलिडे टूर' }, icon: Luggage },
    { id: 'flights', label: { en: 'Flights', hi: 'फ्लाइट' }, icon: Plane },
    { id: 'trains', label: { en: 'Trains (IRCTC)', hi: 'ट्रेन (IRCTC)' }, icon: TrainFront },
    { id: 'buses', label: { en: 'Buses', hi: 'बस टिकट' }, icon: Bus },
    { id: 'csc', label: { en: 'CSC & Docs', hi: 'CSC व दस्तावेज़' }, icon: FileCheck },
  ];

  const handleModeChange = (nextMode: DeskMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setNotice('');
    if (nextMode === 'holidays') {
      setField1('Delhi / Gurugram');
      setField2('');
      setExtra('2 Travellers');
    } else if (nextMode === 'flights') {
      setField1('New Delhi (DEL)');
      setField2('');
      setExtra('Economy · 1 Adult');
    } else if (nextMode === 'trains') {
      setField1('NDLS / DLI / Gurgaon');
      setField2('');
      setExtra('3AC / General');
    } else if (nextMode === 'buses') {
      setField1('IFFCO Chowk / Sikanderpur');
      setField2('');
      setExtra('2 Seats · AC Sleeper');
    } else {
      setField1('');
      setField2('');
      setExtra('Today · Evening Desk');
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (mode === 'csc') {
      if (!field1.trim() || !field2.trim()) {
        setErrorMsg(
          lang === 'en'
            ? 'Please enter your name and 10-digit mobile number.'
            : 'कृपया अपना नाम और मोबाइल नंबर लिखें।'
        );
        return;
      }
      const msg = [
        'Namaste Ben Northeast Tour and Travel (CSC Center),',
        `Service Request: ${cscTopic}`,
        `Name: ${field1.trim()}`,
        `Phone: ${field2.trim()}`,
        `Preferred Slot: ${extra}`,
      ].join('\n');
      setNotice(
        lang === 'en'
          ? 'Opening WhatsApp with your CSC desk request.'
          : 'आपका CSC अनुरोध व्हाट्सएप पर खुल रहा है।'
      );
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      return;
    }

    if (!field1.trim() || !field2.trim()) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter both origin and destination.'
          : 'कृपया प्रस्थान और गंतव्य दोनों भरें।'
      );
      return;
    }

    const modeTitle =
      mode === 'holidays'
        ? 'Holiday Package Enquiry'
        : mode === 'flights'
          ? 'Flight Ticket Enquiry'
          : mode === 'trains'
            ? 'IRCTC Train Ticket Enquiry'
            : 'Bus Ticket Enquiry';

    const msg = [
      'Namaste Ben Northeast Tour and Travel,',
      modeTitle,
      `From: ${field1.trim()}`,
      `To: ${field2.trim()}`,
      `Date: ${date || 'Flexible'}`,
      `Details: ${extra}`,
    ].join('\n');

    setNotice(
      lang === 'en'
        ? 'Opening WhatsApp with your desk request.'
        : 'आपकी पूछताछ व्हाट्सएप पर खुल रही है।'
    );
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const isCompact = variant === 'solid';

  return (
    <div className="rounded-[16px] border border-line bg-surface shadow-[0_10px_32px_rgba(14,23,38,0.06)] overflow-hidden">
      {/* Mode selector header */}
      <div className="border-b border-line bg-paper/70 px-3 sm:px-5 pt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleModeChange(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                active
                  ? 'border-accent text-ink bg-surface rounded-t-lg'
                  : 'border-transparent text-stone hover:text-ink'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-accent-text' : ''}`} strokeWidth={1.6} />
              <span>{lang === 'en' ? tab.label.en : tab.label.hi}</span>
            </button>
          );
        })}
      </div>

      {/* Workbench form fields */}
      <form
        onSubmit={onSubmit}
        noValidate
        className={`p-3.5 sm:p-5 grid grid-cols-1 md:grid-cols-2 ${
          isCompact ? 'lg:grid-cols-2' : 'lg:grid-cols-12'
        } gap-3 items-end`}
      >
        {mode === 'csc' ? (
          <>
            <div className="lg:col-span-4">
              <label
                htmlFor="wb-csc-service"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {lang === 'en' ? 'Select CSC Service' : 'CSC सेवा चुनें'}
              </label>
              <select
                id="wb-csc-service"
                value={cscTopic}
                onChange={(e) => setCscTopic(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3.5 text-base font-medium text-ink focus:border-ink focus:bg-surface focus:outline-none"
              >
                {CSC_OPTIONS.map((opt) => (
                  <option key={opt.en} value={opt.en}>
                    {lang === 'en' ? opt.en : opt.hi}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="wb-csc-name"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {lang === 'en' ? 'Applicant Name' : 'आवेदक का नाम'}
              </label>
              <input
                id="wb-csc-name"
                type="text"
                value={field1}
                onChange={(e) => setField1(e.target.value)}
                placeholder={lang === 'en' ? 'Your full name' : 'अपना पूरा नाम लिखें'}
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3.5 text-base text-ink placeholder:text-stone/60 focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="wb-csc-phone"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {lang === 'en' ? 'Mobile Number' : 'मोबाइल नंबर'}
              </label>
              <input
                id="wb-csc-phone"
                type="tel"
                inputMode="tel"
                value={field2}
                onChange={(e) => setField2(e.target.value)}
                placeholder="10-digit mobile"
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3.5 text-base text-ink placeholder:text-stone/60 focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-accent text-ink text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors"
              >
                <span>{lang === 'en' ? 'Book Desk' : 'स्लॉट बुक करें'}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="lg:col-span-3">
              <label
                htmlFor="wb-from"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {lang === 'en' ? 'From / Boarding' : 'कहाँ से'}
              </label>
              <input
                id="wb-from"
                type="text"
                value={field1}
                onChange={(e) => setField1(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3.5 text-base font-medium text-ink focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="wb-to"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {lang === 'en' ? 'To / Destination' : 'कहाँ तक'}
              </label>
              <input
                id="wb-to"
                type="text"
                value={field2}
                onChange={(e) => setField2(e.target.value)}
                placeholder={
                  mode === 'holidays'
                    ? lang === 'en'
                      ? 'Meghalaya, Sikkim, Kerala...'
                      : 'मेघालय, सिक्किम, केरल...'
                    : mode === 'flights'
                      ? lang === 'en'
                        ? 'Guwahati, Bagdogra, Dubai...'
                        : 'गुवाहाटी, बागडोगरा...'
                      : mode === 'trains'
                        ? lang === 'en'
                          ? 'Guwahati, Howrah, Patna...'
                          : 'गुवाहाटी, हावड़ा...'
                        : lang === 'en'
                          ? 'Manali, Jaipur, Rishikesh...'
                          : 'मनाली, जयपुर, ऋषिकेश...'
                }
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3.5 text-base font-medium text-ink placeholder:text-stone/60 focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="wb-date"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {lang === 'en' ? 'Travel Date' : 'यात्रा तिथि'}
              </label>
              <input
                id="wb-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3 text-base font-medium text-ink focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="wb-extra"
                className="block text-[11px] uppercase tracking-[0.12em] font-medium text-stone mb-1.5"
              >
                {mode === 'holidays'
                  ? lang === 'en'
                    ? 'Travellers'
                    : 'यात्री'
                  : mode === 'flights'
                    ? lang === 'en'
                      ? 'Class & Pax'
                      : 'श्रेणी'
                    : mode === 'trains'
                      ? lang === 'en'
                        ? 'Class / Quota'
                        : 'कोटा'
                      : lang === 'en'
                        ? 'Seats & Type'
                        : 'सीट व बस'}
              </label>
              <input
                id="wb-extra"
                type="text"
                value={extra}
                onChange={(e) => setExtra(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-paper/50 px-3.5 text-base font-medium text-ink focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-accent text-ink text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors"
              >
                <span>
                  {mode === 'holidays'
                    ? lang === 'en'
                      ? 'Get Quote'
                      : 'रेट पूछें'
                    : lang === 'en'
                      ? 'Check Fares'
                      : 'किराया देखें'}
                </span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </>
        )}
      </form>

      {(errorMsg || notice) && (
        <div className="px-4 sm:px-5 pb-3.5">
          {errorMsg && <p className="text-xs font-medium text-red-700">{errorMsg}</p>}
          {notice && <p className="text-xs font-medium text-accent-text">{notice}</p>}
        </div>
      )}
    </div>
  );
}
