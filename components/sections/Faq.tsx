'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaChevronUp, FaPlus } from 'react-icons/fa';
import type { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Stacked Heading + Screen-Edge Rounded Stethoscope Image */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="space-y-3.5">
              <div className="flex items-center gap-3.5">
                <span className="h-[3px] w-10 bg-[var(--color-primary)]" />
                <span className="text-sm font-bold tracking-[0.26em] uppercase text-[var(--color-heading)]">
                  {data.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.18] tracking-tight text-[var(--color-heading)]">
                <span className="block">{data.titleDark}</span>
                <span className="block text-[var(--color-primary)]">
                  {data.titleAccent}
                </span>
              </h2>

              <p className="text-[17px] sm:text-[18px] lg:text-[19px] font-medium text-[#334155] leading-[1.6]">
                {data.subtitle}
              </p>
            </div>

            <div className="relative flex-1 min-h-[240px] w-full lg:w-[calc(100%+max(2rem,calc((100vw-1280px)/2+2rem)))] lg:ml-[calc(-1*max(2rem,calc((100vw-1280px)/2+2rem)))] overflow-hidden rounded-2xl lg:rounded-l-none lg:rounded-r-[38px] bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Large Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${item.question}-${idx}`}
                  className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className={`w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-base sm:text-[18px] font-bold transition-colors ${
                      isOpen
                        ? 'bg-[var(--color-primary-dark)] text-white'
                        : 'bg-white text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <span className="shrink-0">
                      {isOpen ? (
                        <FaChevronUp className="h-3.5 w-3.5 text-white" />
                      ) : (
                        <FaPlus className="h-3.5 w-3.5 text-[var(--color-heading)]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 py-4 text-[15px] sm:text-base text-[#334155] leading-[1.65] bg-[#edf6fb]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
