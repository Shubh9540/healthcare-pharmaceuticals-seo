'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  FaArrowLeft,
  FaArrowRight,
  FaQuoteLeft,
  FaQuoteRight,
} from 'react-icons/fa';
import type { TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const items = data.items;
  const hasSlider = items.length > 1;
  const current = items[activeIdx] ?? items[0];

  if (!current) {
    return null;
  }

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-bg-soft)] px-12 py-10 sm:px-20 sm:py-12 lg:px-24 lg:py-12 lg:min-h-[380px] flex items-center">
          {/* Subtle dotted backdrop texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 right-16 left-1/3 bg-[radial-gradient(var(--color-primary)_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-10"
          />

          {hasSlider && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[var(--color-heading)]/35 text-[var(--color-heading)] shadow-sm hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
              >
                <FaArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[var(--color-heading)]/35 text-[var(--color-heading)] shadow-sm hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
              >
                <FaArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="h-[3px] w-10 bg-[var(--color-primary)]" />
                <span className="text-sm font-bold tracking-[0.26em] uppercase text-[var(--color-heading)]">
                  {data.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.16] tracking-tight text-[var(--color-heading)]">
                <span className="block">{data.titleDark}</span>
                <span className="block text-[var(--color-primary)]">
                  {data.titleAccent}
                </span>
              </h2>

              <blockquote className="text-base sm:text-[17px] lg:text-[18px] font-medium text-[var(--color-text)] leading-[1.65] min-h-[115px]">
                <FaQuoteLeft className="inline-block h-4 w-4 text-[var(--color-primary)] mr-2 -mt-1" />
                <span>{current.quote}</span>
                <FaQuoteRight className="inline-block h-4 w-4 text-[var(--color-primary)] ml-2 -mt-1" />
              </blockquote>

              <div className="flex items-start gap-3.5 pt-1">
                <span className="mt-2.5 h-[3px] w-10 shrink-0 bg-[var(--color-primary)]" />
                <div>
                  <p className="text-base sm:text-[17px] font-extrabold text-[var(--color-heading)]">
                    {current.author}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">{current.role}</p>
                </div>
              </div>
            </div>

            {/* Right Circular Portrait with Cyan Accent Arcs */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative h-60 w-60 sm:h-68 sm:w-68 lg:h-[290px] lg:w-[290px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full border-[4px] border-transparent border-t-[var(--color-accent)] border-r-[var(--color-accent)] rotate-12"
                />
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full border-[4px] border-transparent border-b-[var(--color-accent)]/70 border-l-[var(--color-accent)]/70 -rotate-12"
                />
                <div className="relative h-full w-full rounded-full border-[8px] border-white overflow-hidden bg-white shadow-xl">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
