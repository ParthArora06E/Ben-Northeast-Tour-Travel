'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : 'text-left'} mb-10 md:mb-12`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.14em] mb-2.5 ${
            isDark ? 'text-saffron' : 'text-saffron'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base leading-relaxed ${
            isDark ? 'text-white/75' : 'text-slateText'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
