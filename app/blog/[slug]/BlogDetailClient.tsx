'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogPost, SITE_CONFIG } from '@/data/site';
import { useLanguage } from '@/lib/language-context';
import { buildWhatsAppUrl } from '@/lib/utils';
import { BLUR_DATA_URL } from '@/lib/blur';

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  const { lang, tr } = useLanguage();

  const waMsg =
    lang === 'en'
      ? `Hello Ben Northeast Tour and Travel, I read "${post.title.en}" and have a question.`
      : `नमस्ते Ben Northeast Tour and Travel, मैंने "${post.title.hi}" लेख पढ़ा है।`;

  return (
    <article className="bg-paper min-h-screen pb-20">
      <section className="bg-ink text-white pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-white mb-6"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>{lang === 'en' ? 'All articles' : 'सभी लेख'}</span>
          </Link>

          <p className="eyebrow text-accent mb-3">
            {tr(post.category)} · {post.publishedAt} · {tr(post.readTime)}
          </p>
          <h1 className="font-serif editorial-h2 text-white">{tr(post.title)}</h1>
          <p className="mt-4 text-base text-white/80 leading-relaxed">{tr(post.excerpt)}</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        <div className="relative aspect-[16/10] w-full rounded-panel overflow-hidden border border-line bg-surface">
          <Image
            src={post.image}
            alt={tr(post.title)}
            fill
            priority
            sizes="800px"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="space-y-2.5">
              <h2 className="font-serif text-2xl text-ink">{tr(sec.heading)}</h2>
              <p className="text-[17px] text-stone leading-relaxed max-w-[65ch]">
                {tr(sec.body)}
              </p>
            </section>
          ))}
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-serif text-xl text-ink">
            {lang === 'en'
              ? 'Questions about this route or document?'
              : 'इस विषय पर कोई प्रश्न है?'}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[48px] px-6 rounded-full bg-ink text-white text-sm font-medium inline-flex items-center gap-2"
            >
              <span>WhatsApp</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="h-[48px] px-6 rounded-full border border-ink text-ink text-sm font-medium inline-flex items-center"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
