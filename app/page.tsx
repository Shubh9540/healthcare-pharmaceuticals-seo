import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import type { HealthcarePharmaceuticalsTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Pricing } from '@/components/sections/Pricing';
import { Partners } from '@/components/sections/Partners';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Locations } from '@/components/sections/Locations';

export default function Home() {
  const data = rawData as HealthcarePharmaceuticalsTemplateData;
  const sections = data.categories.HealthcarePharmaceuticals.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.HealthcarePharmaceuticalsHero2} />,
    AboutUs: (
      <AboutUs data={sections.AboutUs.variants.HealthcarePharmaceuticalsAboutUs2} />
    ),
    Services: (
      <Services data={sections.Services.variants.HealthcarePharmaceuticalsServices2} />
    ),
    WhyChooseUs: (
      <WhyChooseUs
        data={sections.WhyChooseUs.variants.HealthcarePharmaceuticalsWhyChooseUs2}
      />
    ),
    Pricing: (
      <Pricing data={sections.Pricing.variants.HealthcarePharmaceuticalsPricing2} />
    ),
    Partners: (
      <Partners data={sections.Partners.variants.HealthcarePharmaceuticalsPartners2} />
    ),
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants.HealthcarePharmaceuticalsTestimonials2}
      />
    ),
    Faq: <Faq data={sections.Faq.variants.HealthcarePharmaceuticalsFaq2} />,
    Locations: (
      <Locations data={sections.Locations.variants.HealthcarePharmaceuticalsLocations2} />
    ),
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
