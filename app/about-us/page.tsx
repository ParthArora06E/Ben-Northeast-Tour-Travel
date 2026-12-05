import type { Metadata } from 'next';
import AboutUsClient from './AboutUsClient';

export const metadata: Metadata = {
  title: 'About Us — Ben Northeast Tour and Travel (CSC Center)',
  description:
    'Learn about Ben Northeast Tour and Travel (CSC Center) in Sikanderpur, DLF Phase 1, Sector 26, Gurugram — rated 4.9/5 from 329 Google reviews and open daily till 11:30 PM.',
};

export default function AboutUsPage() {
  return <AboutUsClient />;
}
