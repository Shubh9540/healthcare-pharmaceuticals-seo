'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaPlay, FaTimes } from 'react-icons/fa';
import type { WhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: WhyChooseUsData;
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <section
      id="why-choose-us"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Column: Pill Badge, 2-Line Heading + Underline, Wide Team Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-[var(--color-primary-soft)] px-4 py-1.5 text-xs font-bold text-[var(--color-heading)]">
                {data.badge}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.22] tracking-tight text-[var(--color-heading)]">
                <span className="block">{data.titleLine1}</span>
                <span className="block">
                  {data.titleLine2Dark}{' '}
                  <span className="relative inline-block text-[var(--color-primary)]">
                    <span>{data.titleLine2Accent}</span>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 -bottom-1.5 h-[3.5px] w-full rounded-full bg-[var(--color-primary)]"
                    />
                  </span>
                </span>
              </h2>
            </div>

            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.teamImage}
                alt={data.teamImageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>

          {/* Middle Sub-column: Production Photo + Unboxed Quality Copy */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.productionImage}
                alt={data.productionImageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <div className="pt-1 space-y-3">
              <h3 className="text-xl sm:text-[22px] font-extrabold text-[var(--color-heading)] leading-[1.28]">
                {data.featureTitle}
              </h3>
              <div className="h-[3px] w-14 rounded-full bg-[var(--color-primary)]" />
              <p className="text-[15px] sm:text-base text-[var(--color-text)] leading-[1.6]">
                {data.featureDescription}
              </p>
            </div>
          </div>

          {/* Right Sub-column: Tall Video / Vial Showcase Card */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={data.videoPlayLabel}
              className="group relative w-full h-full min-h-[280px] overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm cursor-pointer block"
            >
              <Image
                src={data.videoImage}
                alt={data.videoImageAlt}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[var(--color-primary-deep)]/15 group-hover:bg-[var(--color-primary-deep)]/25 transition-colors"
              />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[var(--color-primary)] shadow-lg group-hover:scale-110 transition-transform">
                <FaPlay className="h-5 w-5 ml-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Medium YouTube Video Popup */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={data.videoModalTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl bg-black p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close video popup"
              className="absolute -top-3.5 -right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--color-heading)] shadow-lg hover:bg-[var(--color-primary)] hover:text-white transition-colors"
            >
              <FaTimes className="h-4 w-4" />
            </button>

            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src={data.videoUrl}
                title={data.videoModalTitle}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
