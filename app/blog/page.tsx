import type { Metadata } from 'next';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: 'Travel Blog & Document Guides',
  description:
    'Read guides on best places in North East India in winter, how to book Tatkal train tickets, and documents required for a new Indian passport.',
};

export default function BlogPage() {
  return <BlogClient />;
}
