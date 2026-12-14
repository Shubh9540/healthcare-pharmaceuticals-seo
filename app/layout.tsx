import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import { HealthcarePharmaceuticalsTemplateData } from '@/types/templates.types';
import './globals.css';

export const metadata: Metadata = {
  title: 'Healthcare & Pharmaceuticals — Innovative Healthcare Solutions',
  description:
    'Trusted GMP-certified pharmaceutical manufacturing, research & development, quality assurance, contract manufacturing, and global healthcare solutions.',
  keywords: [
    'Healthcare & Pharmaceuticals',
    'Pharmaceutical Manufacturing',
    'Research & Development',
    'Quality Assurance',
    'Contract Manufacturing',
    'Global Healthcare Solutions',
    'GMP Certified Medicines',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Healthcare & Pharmaceuticals — Innovative Healthcare Solutions',
    description:
      'High-quality medicines, research-driven formulations, and trusted healthcare solutions for a healthier tomorrow.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healthcare & Pharmaceuticals — Innovative Healthcare Solutions',
    description:
      'High-quality medicines, research-driven formulations, and trusted healthcare solutions for a healthier tomorrow.',
  },
  icons: {
    icon: [
      { url: '/healthcare/favicon-hp2.png', type: 'image/png', sizes: '64x64' },
    ],
    shortcut: '/healthcare/favicon-hp2.png',
    apple: '/healthcare/favicon-hp2.png',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  return `https://fonts.googleapis.com/css2?family=${display}:wght@400;500;600;700;800&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as HealthcarePharmaceuticalsTemplateData;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        {children}
      </body>
    </html>
  );
}
