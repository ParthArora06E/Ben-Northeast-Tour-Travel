'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Bus, Plane, TrainFront } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';

type TransportMode = 'flights' | 'trains' | 'buses';

const transportSchema = z.object({
  from: z.string().trim().min(2, 'Origin required'),
  to: z.string().trim().min(2, 'Destination required'),
  date: z.string().trim().min(1, 'Date required'),
  travellers: z
    .string()
    .trim()
    .refine((v) => Number(v) >= 1 && Number(v) <= 50, '1–50'),
  preference: z.string().trim().optional(),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^[0-9+\s-]{8,15}$/.test(v), 'Enter valid phone'),
});

type TransportFormValues = z.infer<typeof transportSchema>;

const CONFIG = {
  flights: {
    icon: Plane,
    title: { en: 'Flight tickets', hi: 'फ्लाइट टिकट' },
    subtitle: {
      en: 'Domestic and international air fares from Delhi with web check-in and seat guidance.',
      hi: 'दिल्ली से घरेलू व अंतरराष्ट्रीय उड़ान टिकट, वेब चेक-इन सहित।',
    },
    routes: [
      'Delhi (DEL) → Guwahati (GAU)',
      'Delhi (DEL) → Bagdogra (IXB)',
      'Delhi (DEL) → Dibrugarh (DIB)',
      'Delhi (DEL) → Imphal (IMF)',
      'Delhi (DEL) → Agartala (IXA)',
      'Delhi (DEL) → Dubai / Bangkok / Bali',
    ],
    prefLabel: { en: 'Class or timing (optional)', hi: 'श्रेणी या समय' },
  },
  trains: {
    icon: TrainFront,
    title: { en: 'IRCTC train tickets', hi: 'IRCTC ट्रेन टिकट' },
    subtitle: {
      en: 'Authorised IRCTC bookings across Rajdhani, Shatabdi, Vande Bharat and express trains.',
      hi: 'राजधानी, शताब्दी, वंदे भारत और एक्सप्रेस ट्रेनों की अधिकृत IRCTC बुकिंग।',
    },
    routes: [
      'New Delhi → Guwahati (Rajdhani / NE Express)',
      'New Delhi → New Jalpaiguri (NJP)',
      'Delhi → Jaipur / Ajmer / Udaipur',
      'New Delhi → Katra / Jammu Tawi',
      'New Delhi → Patna / Lucknow / Gorakhpur',
      'New Delhi → Mumbai / Bengaluru',
    ],
    prefLabel: { en: 'Class or quota (optional)', hi: 'श्रेणी या कोटा' },
  },
  buses: {
    icon: Bus,
    title: { en: 'Volvo and sleeper buses', hi: 'वोल्वो व स्लीपर बस' },
    subtitle: {
      en: 'Interstate AC coaches departing from Sikanderpur, IFFCO Chowk, Rajiv Chowk and Delhi.',
      hi: 'सिकंदरपुर, इफको चौक, राजीव चौक व दिल्ली से AC बस सेवा।',
    },
    routes: [
      'Gurugram → Jaipur / Udaipur / Jodhpur',
      'Gurugram / Delhi → Manali / Shimla / Dharamshala',
      'Gurugram → Haridwar / Rishikesh / Nainital',
      'Delhi → Lucknow / Kanpur / Gorakhpur',
      'Delhi → Chandigarh / Amritsar',
      'Delhi → Katra / Dehradun',
    ],
    prefLabel: { en: 'Boarding point (optional)', hi: 'बोर्डिंग पॉइंट' },
  },
};

export default function TransportBookingClient({ mode }: { mode: TransportMode }) {
  const { lang, tr } = useLanguage();
  const info = CONFIG[mode];

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TransportFormValues>({
    resolver: zodResolver(transportSchema),
    defaultValues: {
      from: 'Delhi / Gurugram',
      to: '',
      date: '',
      travellers: '1',
      preference: '',
      phone: '',
    },
  });

  const onSubmit = (data: TransportFormValues) => {
    const msg =
      lang === 'en'
        ? `Hello Ben Northeast Tour and Travel, ${info.title.en} Enquiry:\nFrom: ${data.from}\nTo: ${data.to}\nDate: ${data.date}\nTravellers: ${data.travellers}${
            data.preference ? `\nPreference: ${data.preference}` : ''
          }${data.phone ? `\nPhone: ${data.phone}` : ''}`
        : `नमस्ते Ben Northeast Tour and Travel, ${info.title.hi} पूछताछ:\nकहाँ से: ${data.from}\nकहाँ तक: ${data.to}\nतारीख: ${data.date}\nयात्री: ${data.travellers}${
            data.preference ? `\nपसंद: ${data.preference}` : ''
          }${data.phone ? `\nमोबाइल: ${data.phone}` : ''}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">{SITE_CONFIG.shortAddress.en}</p>
          <h1 className="font-serif editorial-h1 text-white">{tr(info.title)}</h1>
          <p className="mt-4 max-w-[54ch] text-base text-white/80 leading-relaxed">
            {tr(info.subtitle)}
          </p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 rounded-panel bg-surface border border-line p-6 sm:p-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink mb-6">
            {lang === 'en' ? 'Request route options' : 'उपलब्ध विकल्प पूछें'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="floating-field">
                <input
                  id="tr-from"
                  type="text"
                  placeholder=" "
                  {...register('from')}
                  className="floating-input"
                />
                <label htmlFor="tr-from" className="floating-label">
                  {lang === 'en' ? 'From' : 'कहाँ से'}
                </label>
                {errors.from && (
                  <p className="mt-1 text-xs text-accent-text">{errors.from.message}</p>
                )}
              </div>

              <div className="floating-field">
                <input
                  id="tr-to"
                  type="text"
                  placeholder=" "
                  {...register('to')}
                  className="floating-input"
                />
                <label htmlFor="tr-to" className="floating-label">
                  {lang === 'en' ? 'To' : 'कहाँ तक'}
                </label>
                {errors.to && (
                  <p className="mt-1 text-xs text-accent-text">{errors.to.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="floating-field">
                <input
                  id="tr-date"
                  type="date"
                  placeholder=" "
                  {...register('date')}
                  className="floating-input"
                />
                <label htmlFor="tr-date" className="floating-label">
                  {lang === 'en' ? 'Date' : 'तारीख'}
                </label>
                {errors.date && (
                  <p className="mt-1 text-xs text-accent-text">{errors.date.message}</p>
                )}
              </div>

              <div className="floating-field">
                <input
                  id="tr-travellers"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={50}
                  placeholder=" "
                  {...register('travellers')}
                  className="floating-input"
                />
                <label htmlFor="tr-travellers" className="floating-label">
                  {lang === 'en' ? 'Travellers' : 'यात्री'}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="floating-field">
                <input
                  id="tr-pref"
                  type="text"
                  placeholder=" "
                  {...register('preference')}
                  className="floating-input"
                />
                <label htmlFor="tr-pref" className="floating-label">
                  {tr(info.prefLabel)}
                </label>
              </div>

              <div className="floating-field">
                <input
                  id="tr-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder=" "
                  {...register('phone')}
                  className="floating-input"
                />
                <label htmlFor="tr-phone" className="floating-label">
                  {lang === 'en' ? 'Your phone (optional)' : 'मोबाइल (वैकल्पिक)'}
                </label>
                {errors.phone && (
                  <p className="mt-1 text-xs text-accent-text">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-[52px] rounded-full bg-ink text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-indigoDeep transition-colors"
            >
              <span>{lang === 'en' ? 'Continue on WhatsApp' : 'व्हाट्सएप पर भेजें'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="eyebrow text-stone mb-4">
              {lang === 'en' ? 'Frequent routes' : 'प्रमुख रूट'}
            </p>
            <div className="divide-y divide-line border-y border-line">
              {info.routes.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    const parts = r.split('→');
                    if (parts[1]) setValue('to', parts[1].trim());
                  }}
                  className="w-full min-h-[48px] py-3 flex items-center justify-between text-left text-sm text-ink hover:text-accent-text transition-colors"
                >
                  <span>{r}</span>
                  <ArrowRight className="w-4 h-4 text-stone" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-panel bg-indigoDeep text-white p-7 space-y-4">
            <p className="eyebrow text-accent">{tr(SITE_CONFIG.hoursSummary)}</p>
            <p className="text-sm text-white/80 leading-relaxed">
              {lang === 'en'
                ? 'Same-day bookings and printed boarding passes are handled daily until 11:30 PM.'
                : 'अर्जेंट बुकिंग और प्रिंटेड टिकट प्रतिदिन रात 11:30 बजे तक उपलब्ध हैं।'}
            </p>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center h-[48px] px-6 rounded-full bg-surface text-ink text-sm font-medium"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
