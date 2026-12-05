import type { Metadata } from 'next';
import ContactUsClient from './ContactUsClient';

export const metadata: Metadata = {
  title: 'Contact Us — Sikanderpur, DLF Phase 1, Gurugram',
  description:
    'Visit Ben Northeast Tour and Travel (CSC Center) near Govt Primary School, Sikanderpur, DLF Phase 1, Sector 26, Gurugram 122002. Call or WhatsApp 088262 19776 till 11:30 PM.',
};

export default function ContactUsPage() {
  return <ContactUsClient />;
}
