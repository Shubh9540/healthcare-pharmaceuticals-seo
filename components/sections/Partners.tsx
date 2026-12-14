import Image from 'next/image';
import type { PartnersData } from '@/types/templates.types';

interface PartnersProps {
  data: PartnersData;
}

export function Partners({ data }: PartnersProps) {
  return (
    <section
      id="partners"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 lg:mb-10 space-y-3.5">
          <div className="inline-flex items-center gap-3.5">
            <span className="h-[3px] w-10 bg-[var(--color-primary)]" />
            <span className="text-sm font-bold tracking-[0.26em] uppercase text-[var(--color-heading)]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.25] tracking-tight text-[var(--color-heading)]">
            {data.titleDark}{' '}
            <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
          </h2>

          <p className="text-[17px] sm:text-[18px] lg:text-[20px] font-medium text-[var(--color-text)] leading-[1.6]">
            {data.subtitle}
          </p>
        </div>

        {/* 4x2 Partner Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-5">
          {data.items.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-5 min-h-[104px] shadow-sm hover:border-[var(--color-primary)]/40 hover:shadow-md transition-all"
            >
              <Image
                src={partner.logo}
                alt={partner.alt}
                width={220}
                height={70}
                unoptimized
                className="h-14 sm:h-16 w-[82%] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
