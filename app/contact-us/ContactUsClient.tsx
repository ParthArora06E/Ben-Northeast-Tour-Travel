"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { SITE_CONFIG, TRAVEL_SERVICES, CSC_SERVICES } from "@/data/site";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl } from "@/lib/utils";
import OpenStatusBadge from "@/components/OpenStatusBadge";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid 10-digit phone number"),
  service: z.string().min(2, "Please select a service"),
  message: z.string().min(4, "Please share brief details"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactUsClient() {
  const { lang, tr } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const allServices = [...TRAVEL_SERVICES, ...CSC_SERVICES];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: "Northeast Tour Package",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    const text = [
      "Namaste Ben Northeast Tour and Travel,",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Topic: ${values.service}`,
      `Message: ${values.message}`,
    ].join("\n");

    setSubmitted(true);
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-paper min-h-screen">
      {/* Dark Ink Header */}
      <section className="bg-ink text-white pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-4">
            {tr({ en: "Contact & Visit", hi: "संपर्क और पता" })}
          </p>
          <h1
            className={`editorial-h1 text-white max-w-3xl ${
              lang === "hi" ? "font-hindi-display" : "font-display"
            }`}
          >
            {tr({
              en: "Visit our Gurugram desk or write to us",
              hi: "गुरुग्राम केंद्र पर मिलें या संदेश भेजें",
            })}
          </h1>
          <p className="mt-5 max-w-[60ch] text-base sm:text-lg text-white/75 leading-relaxed">
            {tr({
              en: "Speak directly with our team for Northeast itineraries, urgent flight tickets, or CSC document support in Sikanderpur.",
              hi: "पूर्वोत्तर यात्रा, हवाई व रेल टिकट या सीएससी दस्तावेज़ सहायता के लिए हमारी टीम से सीधे बात करें।",
            })}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="eyebrow mb-3">
                  {tr({ en: "Desk Details", hi: "केंद्र विवरण" })}
                </p>
                <h2 className="editorial-h2 text-ink">
                  {tr({ en: "Ben Northeast Tour & Travel", hi: "बेन नॉर्थईस्ट टूर एंड ट्रैवल" })}
                </h2>
                <div className="mt-4">
                  <OpenStatusBadge theme="light" />
                </div>
              </div>

              <div className="divide-y divide-line border-t border-b border-line">
                <div className="py-5 flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent-text shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-stone mb-1">
                      {tr({ en: "Address", hi: "पता" })}
                    </p>
                    <p className="text-[15px] text-ink leading-relaxed">
                      {tr(SITE_CONFIG.address)}
                    </p>
                    <a
                      href={SITE_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-block mt-2 text-sm font-medium text-accent-text"
                    >
                      {tr({ en: "Open in Google Maps", hi: "गूगल मैप्स पर खोलें" })}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone className="w-5 h-5 text-accent-text shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-stone mb-1">
                      {tr({ en: "Phone & WhatsApp", hi: "फ़ोन और व्हाट्सएप" })}
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-lg font-medium text-ink hover:text-accent-text transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <div className="mt-2">
                      <a
                        href={buildWhatsAppUrl("Namaste, I have an enquiry for Ben Northeast Tour and Travel.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-accent-text link-underline"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                        {tr({ en: "Start WhatsApp chat", hi: "व्हाट्सएप पर बात करें" })}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent-text shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-stone mb-1">
                      {tr({ en: "Opening Hours", hi: "समय" })}
                    </p>
                    <p className="text-[15px] text-ink">
                      {tr(SITE_CONFIG.hoursSummary)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="overflow-hidden rounded-[14px] border border-line bg-surface">
                <iframe
                  title="Ben Northeast Tour and Travel Gurugram Location"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7 bg-surface border border-line rounded-[14px] p-6 sm:p-10">
              <p className="eyebrow mb-3">
                {tr({ en: "Send an Enquiry", hi: "पूछताछ भेजें" })}
              </p>
              <h2 className="editorial-h2 text-ink">
                {tr({
                  en: "Share your travel dates or service request",
                  hi: "अपनी यात्रा तिथि या सेवा आवश्यकता लिखें",
                })}
              </h2>
              <p className="mt-2 text-sm text-stone max-w-[55ch]">
                {tr({
                  en: "Your message opens directly in WhatsApp so we can reply quickly with availability and fare details.",
                  hi: "आपका संदेश सीधे व्हाट्सएप पर खुलेगा ताकि हम उपलब्धता और शुल्क तुरंत साझा कर सकें।",
                })}
              </p>

              {submitted ? (
                <div className="mt-8 rounded-[14px] border border-line bg-paper p-8 text-center">
                  <div className="mx-auto w-11 h-11 rounded-full bg-accent/15 text-accent-text flex items-center justify-center mb-4">
                    <Check className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <h3 className="editorial-h3 text-ink">
                    {tr({ en: "Enquiry ready on WhatsApp", hi: "संदेश व्हाट्सएप पर तैयार है" })}
                  </h3>
                  <p className="mt-2 text-sm text-stone max-w-md mx-auto">
                    {tr({
                      en: "If WhatsApp did not open automatically, call us directly on 088262 19776.",
                      hi: "यदि व्हाट्सएप स्वतः न खुले, तो कृपया 088262 19776 पर कॉल करें।",
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setSubmitted(false);
                    }}
                    className="mt-6 inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 h-[48px] text-sm font-medium text-ink hover:border-ink transition-colors"
                  >
                    {tr({ en: "Send another enquiry", hi: "एक और संदेश भेजें" })}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <div className="floating-field">
                        <input
                          id="contact-name"
                          type="text"
                          placeholder=" "
                          {...register("name")}
                          className="floating-input"
                        />
                        <label htmlFor="contact-name" className="floating-label">
                          {tr({ en: "Full Name", hi: "पूरा नाम" })}
                        </label>
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <div className="floating-field">
                        <input
                          id="contact-phone"
                          type="tel"
                          inputMode="tel"
                          placeholder=" "
                          {...register("phone")}
                          className="floating-input"
                        />
                        <label htmlFor="contact-phone" className="floating-label">
                          {tr({ en: "Phone Number", hi: "फ़ोन नंबर" })}
                        </label>
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="floating-field">
                      <select
                        id="contact-service"
                        {...register("service")}
                        className="floating-input bg-surface"
                      >
                        <option value="Northeast Tour Package">Northeast Tour Package</option>
                        <option value="Custom India or International Trip">
                          Custom India or International Trip
                        </option>
                        {allServices.map((s) => (
                          <option key={s.id} value={s.title.en}>
                            {s.title.en}
                          </option>
                        ))}
                      </select>
                      <label htmlFor="contact-service" className="floating-label">
                        {tr({ en: "Topic or Service", hi: "विषय या सेवा" })}
                      </label>
                    </div>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.service.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-stone mb-2"
                    >
                      {tr({ en: "Travel dates, destination, or document notes", hi: "यात्रा तिथि, गंतव्य या दस्तावेज़ विवरण" })}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      {...register("message")}
                      placeholder={tr({
                        en: "Example: Looking for a 6-day Meghalaya trip for 4 adults in November",
                        hi: "उदाहरण: नवंबर में 4 लोगों के लिए 6 दिन की मेघालय यात्रा",
                      })}
                      className="w-full rounded-[12px] border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-stone/60 focus:border-ink focus:outline-none transition-colors"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-full bg-accent px-8 h-[52px] text-sm font-semibold text-ink hover:bg-accent-hover transition-colors"
                    >
                      {tr({ en: "Continue on WhatsApp", hi: "व्हाट्सएप पर भेजें" })}
                    </button>
                    <Link
                      href="/holidays"
                      className="text-sm font-medium text-stone hover:text-ink link-underline self-start sm:self-auto"
                    >
                      {tr({ en: "Browse holiday itineraries", hi: "यात्रा पैकेज देखें" })}
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUsClient;
