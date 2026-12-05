import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Booking terms, cancellation guidance, and CSC document service policy for Ben Northeast Tour and Travel (CSC Center), Gurugram.",
};

const SECTIONS = [
  {
    title: "1. Travel Packages and Custom Itineraries",
    body: "All holiday itineraries published on this website are indicative starting estimates. Final pricing depends on travel dates, room category, transport vehicle selection, and airline or railway availability at the time of confirmation.",
  },
  {
    title: "2. Booking Confirmation and Payments",
    body: "Bookings are confirmed only after written confirmation from our Gurugram office and receipt of the agreed advance deposit. Flight, train, and bus fares are subject to dynamic carrier rules until ticket issuance.",
  },
  {
    title: "3. Cancellations and Rescheduling",
    body: "Cancellation charges follow the actual airline, railway (IRCTC), hotel, and ground-operator policies applicable to your itinerary. We share exact cancellation slabs clearly before booking.",
  },
  {
    title: "4. CSC and Document Assistance Services",
    body: "For Aadhaar, PAN, passport, bill payments, money deposit, and print services, government portal fees and statutory timelines apply. Applicants must carry original identification documents where required by rules.",
  },
  {
    title: "5. Travel Permits and Weather Conditions",
    body: "Certain Northeast India destinations (such as Sikkim, Arunachal Pradesh, and border areas) require Inner Line Permits (ILP) or Protected Area Permits (PAP). Itinerary routing may adjust for weather or road safety advisories.",
  },
];

export default function TermsPage() {
  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-4">Legal</p>
          <h1 className="editorial-h1 text-white max-w-3xl font-display">
            Terms and Conditions
          </h1>
          <p className="mt-4 text-base text-white/75 max-w-[60ch]">
            Clear guidelines covering holiday bookings, ticketing, and CSC center services at{" "}
            {SITE_CONFIG.name}.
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
              Contact our office
            </Link>
            <Link href="/privacy" className="text-sm font-medium text-ink link-underline">
              Read Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
