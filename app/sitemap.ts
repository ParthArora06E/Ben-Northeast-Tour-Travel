import type { MetadataRoute } from 'next';
import { BLOG_POSTS, HOLIDAY_PACKAGES, SITE_CONFIG } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;

  const staticRoutes = [
    '',
    '/holidays',
    '/north-east',
    '/india-tour-packages',
    '/international-tour-packages',
    '/honeymoon-packages',
    '/flights',
    '/trains',
    '/buses',
    '/services',
    '/offers',
    '/blog',
    '/testimonials',
    '/about-us',
    '/contact-us',
    '/terms',
    '/privacy',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const holidayRoutes = HOLIDAY_PACKAGES.map((pkg) => ({
    url: `${base}/holidays/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...holidayRoutes, ...blogRoutes];
}
