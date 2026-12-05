'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { BLUR_DATA_URL } from '@/lib/blur';

export default function BlogClient() {
  const { lang, tr } = useLanguage();

  return (
    <div className="bg-paper min-h-screen">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-accent mb-3">
            {lang === 'en' ? 'Journal' : 'जर्नल'}
          </p>
          <h1 className="font-serif editorial-h1 text-white max-w-3xl">
            {lang === 'en' ? 'Travel notes and guides.' : 'यात्रा टिप्स व दस्तावेज़ गाइड।'}
          </h1>
          <p className="mt-4 max-w-[54ch] text-base text-white/80 leading-relaxed">
            {lang === 'en'
              ? 'Practical checklists for North East seasons, IRCTC Tatkal timings and passport paperwork.'
              : 'नॉर्थईस्ट मौसम, तत्काल बुकिंग समय और पासपोर्ट दस्तावेजों की जानकारी।'}
          </p>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="group flex flex-col justify-between border-t border-line pt-6">
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[16/10] w-full rounded-card overflow-hidden border border-line bg-surface block mb-5"
                >
                  <Image
                    src={post.image}
                    alt={tr(post.title)}
                    fill
                    sizes="400px"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="object-cover editorial-zoom"
                  />
                </Link>
                <div className="flex items-center gap-3 text-xs text-stone mb-2">
                  <span>{post.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tr(post.readTime)}</span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="font-serif text-xl sm:text-2xl text-ink group-hover:text-accent-text transition-colors leading-snug">
                    {tr(post.title)}
                  </h2>
                </Link>
                <p className="mt-2.5 text-sm text-stone leading-relaxed">
                  {tr(post.excerpt)}
                </p>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="link-underline mt-5 min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-ink self-start"
              >
                <span>{lang === 'en' ? 'Read guide' : 'पूरा लेख पढ़ें'}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
