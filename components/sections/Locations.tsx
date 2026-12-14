import { FaMapMarkerAlt } from 'react-icons/fa';
import type { LocationsData } from '@/types/templates.types';

interface LocationsProps {
  data: LocationsData;
}

export function Locations({ data }: LocationsProps) {
  // Split cities into 4 balanced vertical columns (5 items per column for 20 cities)
  const columnCount = 4;
  const perColumn = Math.ceil(data.cities.length / columnCount);
  const columns = Array.from({ length: columnCount }, (_, colIdx) =>
    data.cities.slice(colIdx * perColumn, (colIdx + 1) * perColumn)
  );

  return (
    <section
      id="locations"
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
            <span className="h-[3px] w-10 bg-[var(--color-primary)]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.25] tracking-tight text-[var(--color-heading)]">
            {data.titleDark}{' '}
            <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
          </h2>

          <p className="text-[17px] sm:text-[18px] lg:text-[20px] font-medium text-[var(--color-text)] leading-[1.6]">
            {data.subtitle}
          </p>
        </div>

        {/* Full-Width 4-Column City Network Grid with Anchor Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--color-border)]">
          {columns.map((colCities, colIdx) => (
            <div
              key={`col-${colIdx}`}
              className="lg:px-6 first:lg:pl-0 last:lg:pr-0 divide-y divide-[var(--color-border)]/70"
            >
              {colCities.map((city, idx) => {
                const words = city.label.split(' ');
                const cityName = words[words.length - 1] ?? '';
                const prefix = words.slice(0, -1).join(' ');
                return (
                  <a
                    key={`${city.label}-${idx}`}
                    href={city.href}
                    className="group flex items-center gap-3 py-3 text-base sm:text-[17px] transition-colors"
                  >
                    <FaMapMarkerAlt className="h-4 w-4 shrink-0 text-[var(--color-primary)] transition-transform group-hover:scale-110" />
                    <span className="text-[var(--color-text)] font-medium group-hover:text-[var(--color-primary)] transition-colors">
                      {prefix}{' '}
                      <strong className="font-extrabold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors">
                        {cityName}
                      </strong>
                    </span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
