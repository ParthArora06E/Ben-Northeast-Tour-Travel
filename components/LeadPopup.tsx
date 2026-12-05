'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Check, X } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useUI } from '@/lib/ui-context';
import { buildWhatsAppUrl } from '@/lib/utils';

const leadSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, 'Enter a valid mobile number'),
  email: z.string().trim().email('Enter a valid email').or(z.literal('')),
  region: z.enum(['Domestic', 'International']),
  destination: z.string().trim().optional(),
  consent: z.boolean().refine((v) => v === true, 'Consent required'),
});

type LeadValues = z.infer<typeof leadSchema>;

export default function LeadPopup() {
  const { lang } = useLanguage();
  const { leadPopupOpen, closeLeadPopup, defaultDestination } = useUI();
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      region: 'Domestic',
      destination: '',
      consent: true,
    },
  });

  useEffect(() => {
    if (defaultDestination) setValue('destination', defaultDestination);
  }, [defaultDestination, setValue]);

  const handleClose = () => {
    setSubmitted(false);
    closeLeadPopup();
  };

  useEffect(() => {
    if (!leadPopupOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const el = dialogRef.current;
    const focusables = el?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), select:not([disabled])'
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        closeLeadPopup();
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

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [leadPopupOpen, closeLeadPopup]);

  if (!leadPopupOpen) return null;

  const onSubmit = (data: LeadValues) => {
    const msg =
      lang === 'en'
        ? `Hello Ben Northeast Tour and Travel, Trip Enquiry:\nName: ${data.name}\nMobile: ${data.mobile}${
            data.email ? `\nEmail: ${data.email}` : ''
          }\nRegion: ${data.region}${data.destination ? `\nDestination: ${data.destination}` : ''}`
        : `नमस्ते Ben Northeast Tour and Travel, यात्रा पूछताछ:\nनाम: ${data.name}\nमोबाइल: ${data.mobile}${
            data.email ? `\nईमेल: ${data.email}` : ''
          }\nक्षेत्र: ${data.region}${data.destination ? `\nगंतव्य: ${data.destination}` : ''}`;

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    reset();
  };

  return (
    <div
      className="fixed inset-0 z-[85] bg-ink/55 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Plan my trip"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-panel sm:rounded-panel bg-paper border border-line p-6 sm:p-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
      >
        <div className="flex items-start justify-between pb-5 border-b border-line mb-6">
          <div>
            <p className="eyebrow text-accent-text mb-1">
              {lang === 'en' ? 'Private Consultation' : 'यात्रा परामर्श'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">
              {lang === 'en' ? 'Plan your journey' : 'अपनी यात्रा की योजना बनाएं'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="min-w-[44px] min-h-[44px] rounded-full border border-line flex items-center justify-center text-ink hover:bg-surface"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full border border-ink flex items-center justify-center mx-auto">
              <Check className="w-5 h-5 text-ink" strokeWidth={1.5} />
            </div>
            <p className="font-serif text-2xl text-ink">
              {lang === 'en' ? 'Enquiry opened on WhatsApp.' : 'व्हाट्सएप पर अनुरोध तैयार है।'}
            </p>
            <p className="text-sm text-stone">
              {lang === 'en'
                ? 'Our Sikanderpur desk will reply with route options and net fares.'
                : 'हमारी टीम जल्द ही विकल्प साझा करेगी।'}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="h-[52px] px-8 rounded-full bg-ink text-white text-sm font-medium"
            >
              {lang === 'en' ? 'Close' : 'बंद करें'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="floating-field">
              <input
                id="lead-name"
                type="text"
                autoComplete="name"
                placeholder=" "
                {...register('name')}
                className="floating-input"
              />
              <label htmlFor="lead-name" className="floating-label">
                {lang === 'en' ? 'Full name *' : 'पूरा नाम *'}
              </label>
              {errors.name && <p className="mt-1 text-xs text-accent-text">{errors.name.message}</p>}
            </div>

            <div className="floating-field">
              <input
                id="lead-mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder=" "
                {...register('mobile')}
                className="floating-input"
              />
              <label htmlFor="lead-mobile" className="floating-label">
                {lang === 'en' ? 'Mobile or WhatsApp *' : 'मोबाइल या व्हाट्सएप *'}
              </label>
              {errors.mobile && (
                <p className="mt-1 text-xs text-accent-text">{errors.mobile.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="floating-field">
                <select
                  id="lead-region"
                  {...register('region')}
                  className="floating-input floating-select"
                >
                  <option value="Domestic">India &amp; North East</option>
                  <option value="International">International</option>
                </select>
                <label htmlFor="lead-region" className="floating-label">
                  {lang === 'en' ? 'Region' : 'क्षेत्र'}
                </label>
              </div>

              <div className="floating-field">
                <input
                  id="lead-dest"
                  type="text"
                  placeholder=" "
                  {...register('destination')}
                  className="floating-input"
                />
                <label htmlFor="lead-dest" className="floating-label">
                  {lang === 'en' ? 'Destination (optional)' : 'गंतव्य (वैकल्पिक)'}
                </label>
              </div>
            </div>

            <div className="floating-field">
              <input
                id="lead-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder=" "
                {...register('email')}
                className="floating-input"
              />
              <label htmlFor="lead-email" className="floating-label">
                {lang === 'en' ? 'Email (optional)' : 'ईमेल (वैकल्पिक)'}
              </label>
              {errors.email && (
                <p className="mt-1 text-xs text-accent-text">{errors.email.message}</p>
              )}
            </div>

            <label className="flex items-start gap-3 text-xs text-stone cursor-pointer py-1">
              <input
                type="checkbox"
                {...register('consent')}
                className="mt-1 w-4 h-4 rounded border-line text-ink focus:ring-ink"
              />
              <span>
                {lang === 'en'
                  ? 'Allow Ben Northeast Tour and Travel to reply via WhatsApp or phone.'
                  : 'व्हाट्सएप या फोन द्वारा संपर्क करने की अनुमति दें।'}
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-accent-text">{errors.consent.message}</p>
            )}

            <button
              type="submit"
              className="w-full h-[52px] rounded-full bg-ink text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-indigoDeep transition-colors"
            >
              <span>{lang === 'en' ? 'Continue on WhatsApp' : 'व्हाट्सएप पर भेजें'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
