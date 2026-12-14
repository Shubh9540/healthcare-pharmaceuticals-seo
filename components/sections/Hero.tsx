'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  FaArrowRight,
  FaCheckCircle,
  FaCommentDots,
  FaCube,
  FaEnvelope,
  FaFlask,
  FaPhoneAlt,
  FaPills,
  FaShieldAlt,
  FaUser,
} from 'react-icons/fa';
import type { HeroData, HeroFeatureBadge } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

function renderFeatureIcon(icon: HeroFeatureBadge['icon']) {
  switch (icon) {
    case 'medicine':
      return <FaPills className="h-9 w-9 text-[var(--color-primary)]" />;
    case 'research':
      return <FaFlask className="h-9 w-9 text-[var(--color-primary)]" />;
    case 'safety':
      return <FaShieldAlt className="h-9 w-9 text-[var(--color-primary)]" />;
  }
}

export function Hero({ data }: HeroProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setMessage('');
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden hero-surface">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-10 pb-0 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4">
          {/* Left Column: Badge, Large 3-Line Headline, Subtitle, Underline, Feature Dividers */}
          <div className="lg:col-span-5 pb-10 lg:pb-14 space-y-5 self-center">
            <span className="inline-block rounded-full bg-[var(--color-primary-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--color-primary-dark)]">
              {data.badge}
            </span>

            <h1 className="text-[40px] sm:text-[50px] lg:text-[56px] font-extrabold leading-[1.06] tracking-tight text-[var(--color-heading)]">
              <span className="block">{data.headlineTop}</span>
              <span className="block text-[var(--color-primary)]">
                {data.headlineAccent}
              </span>
              <span className="block">{data.headlineBottom}</span>
            </h1>

            <div className="space-y-3.5">
              <p className="text-[17px] sm:text-[18px] font-medium text-[var(--color-heading)]/90 max-w-md leading-relaxed">
                {data.subtitle}
              </p>
              <div className="h-[3.5px] w-12 rounded-full bg-[var(--color-primary)]" />
            </div>

            <div className="grid grid-cols-3 divide-x divide-[var(--color-border)] pt-3 max-w-md">
              {data.features.map((feat, idx) => {
                const words = feat.label.split(' ');
                const line1 = words[0] ?? '';
                const line2 = words.slice(1).join(' ');
                return (
                  <div
                    key={`${feat.label}-${idx}`}
                    className="flex flex-col items-center text-center gap-2.5 px-3 first:pl-0 last:pr-0"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center">
                      {renderFeatureIcon(feat.icon)}
                    </span>
                    <span className="text-sm sm:text-[15px] font-extrabold text-[var(--color-heading)] leading-snug">
                      <span className="block">{line1}</span>
                      {line2 && <span className="block">{line2}</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Column: Seamless Circular Halo + Tall Doctor Visual */}
          <div className="lg:col-span-3 flex justify-center items-end relative self-end">
            <div className="relative w-[270px] sm:w-[310px] lg:w-[340px] h-[360px] sm:h-[420px] lg:h-[460px] flex items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-6 bottom-6 rounded-full border-[5px] border-[var(--color-accent)]/50 bg-gradient-to-b from-white/75 to-[var(--color-bg-soft)]/50"
              />
              <div className="relative z-10 w-full h-full overflow-hidden rounded-t-full">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  unoptimized
                  priority
                  className="object-cover object-top mix-blend-multiply"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Now Card */}
          <div className="lg:col-span-4 pb-8 lg:pb-12 self-center">
            <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 shadow-[0_18px_45px_var(--color-shadow)]">
              <div className="mb-4">
                <h2 className="text-2xl font-extrabold text-[var(--color-heading)]">
                  {data.form.titleMain}{' '}
                  <span className="text-[var(--color-primary)]">
                    {data.form.titleAccent}
                  </span>
                </h2>
                <div className="h-[3px] w-10 rounded-full bg-[var(--color-primary)] mt-1.5" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div className="relative">
                  <FaUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.form.namePlaceholder}
                    aria-label={data.form.namePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaEnvelope className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.emailPlaceholder}
                    aria-label={data.form.emailPlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaPhoneAlt className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={data.form.phonePlaceholder}
                    aria-label={data.form.phonePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaCube className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-label={data.form.servicePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3 py-2.5 text-sm text-[var(--color-heading)] focus:border-[var(--color-primary)] focus:outline-none"
                  >
                    <option value="">{data.form.servicePlaceholder}</option>
                    {data.form.serviceOptions.map((opt, idx) => (
                      <option key={`${opt}-${idx}`} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <FaCommentDots className="pointer-events-none absolute left-3.5 top-3 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={data.form.messagePlaceholder}
                    aria-label={data.form.messagePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-9 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-base font-bold text-white shadow-sm transition-colors"
                >
                  <span>{data.form.submitLabel}</span>
                  <FaArrowRight className="h-3.5 w-3.5" />
                </button>

                {status === 'success' && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-3 py-2">
                    <FaCheckCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{data.form.successMessage}</span>
                  </p>
                )}

                {status === 'error' && (
                  <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3 py-2">
                    {data.form.errorMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Teal Strip */}
      <div className="h-2 w-full bg-[var(--color-primary)]" />
    </section>
  );
}
