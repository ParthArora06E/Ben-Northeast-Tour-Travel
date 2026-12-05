import type { Metadata } from 'next';
import TransportBookingClient from '@/components/TransportBookingClient';

export const metadata: Metadata = {
  title: 'Volvo & Sleeper Bus Ticket Booking — Gurugram & Delhi NCR',
  description:
    'Book AC Volvo and sleeper bus tickets from Sikanderpur, IFFCO Chowk, Rajiv Chowk & Delhi to Jaipur, Manali, Shimla, Haridwar, Lucknow & more.',
};

export default function BusesPage() {
  return <TransportBookingClient mode="buses" />;
}
