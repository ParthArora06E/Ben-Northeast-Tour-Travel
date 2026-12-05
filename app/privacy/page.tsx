import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ben Northeast Tour and Travel (CSC Center) handles enquiry details, passenger data, and document privacy.",
};

const SECTIONS = [
  {
    title: "1. Information You Share",
    body: "When you submit a trip enquiry or contact us via WhatsApp, we collect only the name, phone number, travel dates, and service notes you voluntarily share so we can prepare an accurate response.",
  },
  {
    title: "2. How We Use Information",
    body: "Your contact and passenger details are used strictly to quote itineraries, issue flight, rail, or bus tickets, arrange hotel reservations, and assist with requested CSC portal applications.",
  },
  {
    title: "3. Document Confidentiality",
    body: "Copies of identity documents shared at our Sikanderpur CSC center for Aadhaar, PAN, passport, or ticketing services are used solely for processing the requested application and are never sold or shared for marketing.",
  },
  {
    title: "4. Cookies and Local Preferences",
    body: "We store minimal browser preferences such as language selection (English or Hindi) and cookie notice acknowledgement locally on your device.",
  },
  {
    title: "5. Questions or Corrections",
    body: `If you would like to update or remove enquiry details shared with ${SITE_CONFIG.name}, call ${SITE_CONFIG.phoneDisplay} or visit our Gurugram office.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-4">Privacy</p>
          <h1 className="editorial-h1 text-white max-w-3xl font-display">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base text-white/75 max-w-[60ch]">
            How we respect and safeguard your travel enquiry and CSC service records.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl divide-y divide-line border-t border-b border-line">
            {SECTIONS.map((item) => (
              <div key={item.title} className="py-7">
                <h2 className="editorial-h3 text-ink mb-2">{item.title}</h2>
                <p className="text-[16px] text-stone leading-relaxed max-w-[65ch]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 h-[50px] text-sm font-semibold text-ink hover:bg-accent-hover transition-colors"
            >
              Speak with us
            </Link>
            <Link href="/terms" className="text-sm font-medium text-ink link-underline">
              Read Terms and Conditions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
