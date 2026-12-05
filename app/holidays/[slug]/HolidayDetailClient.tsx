'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { HolidayPackage, REVIEWS, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl, formatINR } from '@/lib/utils';
import { BLUR_DATA_URL } from '@/lib/blur';
import ReviewCard from '@/components/ReviewCard';

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, 'Enter a valid mobile number'),
  travelDate: z.string().trim().min(1, 'Select a date'),
  travellers: z
    .string()
    .trim()
    .refine((v) => Number(v) >= 1 && Number(v) <= 50, '1 to 50 travellers'),
  notes: z.string().trim().optional(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

export default function HolidayDetailClient({ pkg }: { pkg: HolidayPackage }) {
  const { lang, tr } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: '', phone: '', travelDate: '', travellers: '2', notes: '' },
  });

  const onSubmit = (data: EnquiryValues) => {
    const msg =
      lang === 'en'
        ? `Hello Ben Northeast Tour and Travel, Holiday Enquiry:\nPackage: ${pkg.title.en}\nName: ${data.name}\nPhone: ${data.phone}\nDate: ${data.travelDate}\nTravellers: ${data.travellers}${
            data.notes ? `\nNotes: ${data.notes}` : ''
          }`
        : `नमस्ते Ben Northeast Tour and Travel, टूर पूछताछ:\nपैकेज: ${pkg.title.hi}\nनाम: ${data.name}\nफोन: ${data.phone}\nतारीख: ${data.travelDate}\nयात्री: ${data.travellers}${
            data.notes ? `\nनोट: ${data.notes}` : ''
          }`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-paper min-h-screen pb-20">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/holidays"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>{lang === 'en' ? 'All journeys' : 'सभी यात्राएं'}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow text-accent">
                {tr(pkg.durationLabel)} · {tr(pkg.bestSeason)}
              </p>
              <h1 className="font-serif editorial-h1 text-white">{tr(pkg.title)}</h1>
              <p className="text-sm text-white/75">{tr(pkg.location)}</p>
              <p className="text-base text-white/85 max-w-[54ch] leading-relaxed">
                {tr(pkg.summary)}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] sm:aspect-[16/11] w-full rounded-panel overflow-hidden border border-white/15">
                <Image
                  src={pkg.image}
                  alt={tr(pkg.imageAlt)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <p className="eyebrow text-stone mb-4">
                {lang === 'en' ? 'Highlights' : 'मुख्य आकर्षण'}
              </p>
              <div className="divide-y divide-line border-y border-line">
                {pkg.highlights.map((h, i) => (
                  <div key={i} className="py-4 flex items-center gap-3 text-base text-ink">
                    <Check className="w-4 h-4 text-accent-text shrink-0" strokeWidth={1.5} />
                    <span>{tr(h)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow text-stone mb-6">
                {lang === 'en' ? 'Day-by-day itinerary' : 'दिन-वार यात्रा'}
              </p>
              <div className="relative pl-6 border-l border-line space-y-8">
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="relative">
                    <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-ink" />
                    <p className="eyebrow text-accent-text mb-1">
                      {lang === 'en' ? `Day ${step.day}` : `दिन ${step.day}`}
                    </p>
                    <h2 className="font-serif text-xl sm:text-2xl text-ink">
                      {tr(step.title)}
                    </h2>
                    <p className="mt-2 text-[16px] text-stone leading-relaxed max-w-[60ch]">
                      {tr(step.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-line">
              <div>
                <h3 className="font-serif text-xl text-ink mb-4">
                  {lang === 'en' ? 'Included' : 'शामिल'}
                </h3>
                <ul className="space-y-2.5 text-sm text-stone">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-ink shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{tr(inc)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-xl text-ink mb-4">
                  {lang === 'en' ? 'Not included' : 'शामिल नहीं'}
                </h3>
                <ul className="space-y-2.5 text-sm text-stone">
                  {pkg.exclusions.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-stone shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{tr(exc)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {pkg.gallery.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pkg.gallery.map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-[4/3] rounded-card overflow-hidden border border-line bg-surface"
                  >
                    <Image
                      src={img}
                      alt={`${tr(pkg.title)} ${i + 1}`}
                      fill
                      sizes="420px"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {REVIEWS.slice(0, 2).map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          </div>

          {/* Right Sticky Enquire Box */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-panel bg-surface border border-line p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-line flex items-baseline justify-between">
                <div>
                  <p className="eyebrow text-stone mb-1">
                    {lang === 'en' ? 'Starting from' : 'शुरुआती'}
                  </p>
                  <p className="font-serif text-3xl text-ink">
                    {formatINR(pkg.startingPrice)}
                  </p>
                </div>
                <span className="text-xs text-stone">{tr(pkg.durationLabel)}</span>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
                <div className="floating-field">
                  <input
                    id="pkg-name"
                    type="text"
                    autoComplete="name"
                    placeholder=" "
                    {...register('name')}
                    className="floating-input"
                  />
                  <label htmlFor="pkg-name" className="floating-label">
                    {lang === 'en' ? 'Full name' : 'पूरा नाम'}
                  </label>
                  {errors.name && (
                    <p className="mt-1 text-xs text-accent-text">{errors.name.message}</p>
                  )}
                </div>

                <div className="floating-field">
                  <input
                    id="pkg-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder=" "
                    {...register('phone')}
                    className="floating-input"
                  />
                  <label htmlFor="pkg-phone" className="floating-label">
                    {lang === 'en' ? 'Phone or WhatsApp' : 'फोन या व्हाट्सएप'}
                  </label>
                  {errors.phone && (
                    <p className="mt-1 text-xs text-accent-text">{errors.phone.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="floating-field">
                    <input
                      id="pkg-date"
                      type="date"
                      placeholder=" "
                      {...register('travelDate')}
                      className="floating-input"
                    />
                    <label htmlFor="pkg-date" className="floating-label">
                      {lang === 'en' ? 'Date' : 'तारीख'}
                    </label>
                    {errors.travelDate && (
                      <p className="mt-1 text-xs text-accent-text">{errors.travelDate.message}</p>
                    )}
                  </div>

                  <div className="floating-field">
                    <input
                      id="pkg-trav"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={50}
                      placeholder=" "
                      {...register('travellers')}
                      className="floating-input"
                    />
                    <label htmlFor="pkg-trav" className="floating-label">
                      {lang === 'en' ? 'Travellers' : 'यात्री'}
                    </label>
                  </div>
                </div>

                <div className="floating-field">
                  <input
                    id="pkg-notes"
                    type="text"
                    placeholder=" "
                    {...register('notes')}
                    className="floating-input"
                  />
                  <label htmlFor="pkg-notes" className="floating-label">
                    {lang === 'en' ? 'Notes (optional)' : 'नोट (वैकल्पिक)'}
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full h-[52px] rounded-full bg-ink text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-indigoDeep transition-colors"
                >
                  <span>{lang === 'en' ? 'Enquire on WhatsApp' : 'व्हाट्सएप पर पूछें'}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </form>

              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full h-[52px] rounded-full border border-ink text-ink text-sm font-medium inline-flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
