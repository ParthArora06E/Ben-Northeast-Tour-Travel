import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Services — Flight, Train, Bus, Passport, Aadhaar, PAN & CSC Center',
  description:
    'Explore all travel & CSC services in Sikanderpur, DLF Phase 1, Gurugram: Flight & IRCTC Train tickets, Bus booking, Passport, Aadhaar & PAN services, Electricity bill payment, Money deposit, Photo print, Xerox & Laptop software help.',
};

export default function ServicesPage() {
  return <ServicesClient />;
}
