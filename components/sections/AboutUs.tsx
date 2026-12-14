import Image from 'next/image';
import { FaCertificate, FaFlask, FaUsers } from 'react-icons/fa';
import type { AboutHighlight, AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

function renderHighlightIcon(icon: AboutHighlight['icon']) {
  switch (icon) {
    case 'research':
      return <FaFlask className="h-7 w-7 text-[var(--color-primary)]" />;
    case 'quality':
      return <FaCertificate className="h-7 w-7 text-[var(--color-primary)]" />;
    case 'patient':
      return <FaUsers className="h-7 w-7 text-[var(--color-primary)]" />;
  }
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-9">
          {/* Left Column: Full-Width Layered Lab Researcher & Vials Inset */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full pb-4 pl-4 sm:pl-6">
              <div
                aria-hidden="true"
                className="absolute -top-4 left-0 h-32 w-32 rounded-[28px] bg-[var(--color-primary)]"
              />
              <div className="relative z-10 aspect-[11/10] w-full overflow-hidden rounded-[26px] border-4 border-white shadow-[0_14px_40px_var(--color-shadow)] bg-[var(--color-bg-soft)]">
                <Image
                  src={data.mainImage}
                  alt={data.mainImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="relative z-20 -mt-20 -ml-3 sm:-ml-5 w-[210px] sm:w-[240px] aspect-[16/10] overflow-hidden rounded-2xl border-4 border-white shadow-xl bg-[var(--color-bg-soft)]">
                <Image
                  src={data.insetImage}
                  alt={data.insetImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: About Copy & Full-Width 3 Divided Highlights */}
          <div className="lg:col-span-7 space-y-5 lg:pt-6">
            <div className="flex items-center gap-3.5">
              <span className="h-[3px] w-10 bg-[var(--color-primary)]" />
              <span className="text-sm font-bold tracking-[0.26em] uppercase text-[var(--color-heading)]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="text-[28px] sm:text-[34px] lg:text-[34px] xl:text-[38px] font-extrabold leading-[1.3] tracking-[-0.015em] text-[var(--color-heading)]">
              <span className="block">{data.titleLine1}</span>
              <span className="block xl:whitespace-nowrap">
                {data.titleLine2Dark}{' '}
                <span className="text-[var(--color-primary)]">
                  {data.titleLine2Accent}
                </span>
              </span>
            </h2>

            <p className="text-[17px] sm:text-[18px] lg:text-[20px] font-medium text-[var(--color-text)] leading-[1.6]">
              {data.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border)] pt-3">
              {data.highlights.map((item, idx) => {
                const words = item.label.split(' ');
                const firstWord = words[0] ?? '';
                const restWords = words.slice(1).join(' ');
                return (
                  <div
                    key={`${item.label}-${idx}`}
                    className="flex items-center gap-4 py-3 sm:py-1 sm:px-6 first:sm:pl-0 last:sm:pr-0"
                  >
                    <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)]">
                      {renderHighlightIcon(item.icon)}
                    </span>
                    <span className="text-base sm:text-[17px] lg:text-[18px] font-bold text-[var(--color-heading)] leading-tight">
                      <span className="block">{firstWord}</span>
                      {restWords && <span className="block">{restWords}</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
