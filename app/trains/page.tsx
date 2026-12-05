import type { Metadata } from 'next';
import TransportBookingClient from '@/components/TransportBookingClient';

export const metadata: Metadata = {
  title: 'IRCTC Train Ticket Booking — Sikanderpur, DLF Phase 1, Gurugram',
  description:
    'Authorized IRCTC train ticket booking, Rajdhani/Vande Bharat reservations, and Tatkal guidance in Sector 26, Sikanderpur, Gurugram open daily till 11:30 PM.',
};

export default function TrainsPage() {
  return <TransportBookingClient mode="trains" />;
}
