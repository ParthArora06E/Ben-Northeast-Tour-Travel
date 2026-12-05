import type { Metadata } from 'next';
import TestimonialsClient from './TestimonialsClient';

export const metadata: Metadata = {
  title: 'Testimonials — 4.9★ Google Rating (329+ Reviews)',
  description:
    'Read verified customer testimonials for Ben Northeast Tour and Travel (CSC Center) in Sikanderpur, DLF Phase 1, Gurugram.',
};

export default function TestimonialsPage() {
  return <TestimonialsClient />;
}
