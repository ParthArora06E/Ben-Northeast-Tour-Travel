'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { BLUR_DATA_URL } from '@/lib/blur';
import Reveal from '@/components/Reveal';

export default function JournalSection() {
  const { lang, tr } = useLanguage();

  return (
    <section className="py-14 lg:py-20 bg-paper">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="eyebrow text-accent-text mb-2.5">
              {lang === 'en' ? 'Briefings & Guides' : 'यात्रा मार्गदर्शिका'}
            </p>
            <h2 className="font-serif editorial-h2 text-ink">
              {lang === 'en' ? 'Practical notes before you travel.' : 'यात्रा से पहले ज़रूरी जानकारी।'}
            </h2>
          </div>

          <Link
            href="/blog"
            className="h-11 px-5 rounded-xl border border-line bg-surface text-sm font-medium text-ink inline-flex items-center gap-2 hover:border-ink transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'en' ? 'All guides' : 'सभी लेख'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group rounded-[16px] border border-line bg-surface overflow-hidden flex flex-col hover:border-ink/40 transition-colors"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-ink block shrink-0"
              >
                <Image
                  src={post.image}
                  alt={tr(post.title)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover editorial-zoom"
                />
              </Link>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-xs text-stone mb-2.5">
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tr(post.readTime)}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block">
                    <h3 className="font-serif text-xl text-ink group-hover:text-accent-text transition-colors leading-snug">
                      {tr(post.title)}
                    </h3>
                  </Link>

                  <p className="mt-2 text-xs sm:text-sm text-stone leading-relaxed line-clamp-3">
                    {tr(post.excerpt)}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-line">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent-text transition-colors"
                  >
                    <span>{lang === 'en' ? 'Read briefing' : 'लेख पढ़ें'}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
