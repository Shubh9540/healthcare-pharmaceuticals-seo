import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import type { PricingData } from '@/types/templates.types';

interface PricingProps {
  data: PricingData;
}

export function Pricing({ data }: PricingProps) {
  return (
    <section
      id="pricing"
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

        {/* 3-Column Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {data.plans.map((plan, idx) => (
            <div
              key={`${plan.name}-${idx}`}
              className={`relative flex flex-col justify-between rounded-3xl p-7 lg:p-8 transition-all ${
                plan.featured
                  ? 'bg-[var(--color-primary-dark)] text-white shadow-[0_20px_50px_var(--color-shadow)] border-2 border-[var(--color-primary)]'
                  : 'bg-[var(--color-card)] text-[var(--color-heading)] border border-[var(--color-border)] shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3
                    className={`text-xl font-extrabold ${
                      plan.featured ? 'text-white' : 'text-[var(--color-heading)]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span className="rounded-full bg-[var(--color-primary)] px-3.5 py-1 text-xs font-bold text-white">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    plan.featured ? 'text-slate-200' : 'text-[var(--color-text)]'
                  }`}
                >
                  {plan.description}
                </p>

                <div
                  className={`flex items-baseline gap-2 pb-6 mb-6 border-b ${
                    plan.featured ? 'border-white/15' : 'border-[var(--color-border)]'
                  }`}
                >
                  <span
                    className={`text-4xl lg:text-[44px] font-extrabold tracking-tight ${
                      plan.featured ? 'text-white' : 'text-[var(--color-heading)]'
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      plan.featured ? 'text-cyan-200' : 'text-[var(--color-text-muted)]'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <li
                      key={`${feat}-${fIdx}`}
                      className="flex items-start gap-3 text-[15px]"
                    >
                      <FaCheckCircle
                        className={`h-4 w-4 mt-1 shrink-0 ${
                          plan.featured
                            ? 'text-[var(--color-accent)]'
                            : 'text-[var(--color-primary)]'
                        }`}
                      />
                      <span
                        className={
                          plan.featured ? 'text-slate-100' : 'text-[var(--color-text)]'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={plan.ctaHref}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base font-bold transition-colors ${
                  plan.featured
                    ? 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white'
                    : 'bg-[var(--color-primary-soft)] hover:bg-[var(--color-primary)] text-[var(--color-heading)] hover:text-white'
                }`}
              >
                <span>{plan.ctaLabel}</span>
                <FaArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

