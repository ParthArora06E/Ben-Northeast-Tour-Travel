import type { Metadata } from 'next';
import TransportBookingClient from '@/components/TransportBookingClient';

export const metadata: Metadata = {
  title: 'Flight Ticket Booking Gurugram — Domestic & International Air Fares',
  description:
    'Book domestic and international flight tickets in Sikanderpur, DLF Phase 1, Gurugram. Specializing in Delhi to Guwahati, Bagdogra, Shillong, Imphal, Dubai & Bangkok routes till 11:30 PM.',
};

export default function FlightsPage() {
  return <TransportBookingClient mode="flights" />;
}
