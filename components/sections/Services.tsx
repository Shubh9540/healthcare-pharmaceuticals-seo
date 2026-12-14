import Image from 'next/image';
import {
  FaCapsules,
  FaCheckDouble,
  FaClipboardCheck,
  FaFlask,
  FaGlobeAmericas,
  FaHospitalSymbol,
  FaIndustry,
  FaVials,
} from 'react-icons/fa';
import type { ServiceItem, ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'manufacturing':
      return <FaIndustry className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'research':
      return <FaFlask className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'quality':
      return <FaCheckDouble className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'contract':
      return <FaVials className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'healthcare':
      return <FaHospitalSymbol className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'product':
      return <FaCapsules className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'regulatory':
      return <FaClipboardCheck className="h-5 w-5 text-[var(--color-primary)]" />;
    case 'supply':
      return <FaGlobeAmericas className="h-5 w-5 text-[var(--color-primary)]" />;
  }
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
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

        {/* 4-Column Compact Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {data.items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="group grid grid-cols-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="col-span-7 p-3.5 flex flex-col justify-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-soft)]">
                  {renderServiceIcon(item.icon)}
                </span>
                <div className="space-y-1">
                  <h3 className="text-[15px] font-extrabold text-[var(--color-heading)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text)] leading-[1.45]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="col-span-5 p-2 pl-0">
                <div className="relative h-full min-h-[140px] w-full overflow-hidden rounded-xl bg-[var(--color-bg-soft)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
