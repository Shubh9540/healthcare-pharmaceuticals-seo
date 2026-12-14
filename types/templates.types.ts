export interface HeroFeatureBadge {
  icon: 'medicine' | 'research' | 'safety';
  label: string;
}

export interface HeroFormConfig {
  titleMain: string;
  titleAccent: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface HeroData {
  badge: string;
  headlineTop: string;
  headlineAccent: string;
  headlineBottom: string;
  subtitle: string;
  features: HeroFeatureBadge[];
  image: string;
  imageAlt: string;
  form: HeroFormConfig;
}

export interface AboutHighlight {
  icon: 'research' | 'quality' | 'patient';
  label: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleLine2Dark: string;
  titleLine2Accent: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  insetImage: string;
  insetImageAlt: string;
  highlights: AboutHighlight[];
}

export interface ServiceItem {
  icon:
    | 'manufacturing'
    | 'research'
    | 'quality'
    | 'contract'
    | 'healthcare'
    | 'product'
    | 'regulatory'
    | 'supply';
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface WhyChooseUsData {
  badge: string;
  titleLine1: string;
  titleLine2Dark: string;
  titleLine2Accent: string;
  teamImage: string;
  teamImageAlt: string;
  productionImage: string;
  productionImageAlt: string;
  featureTitle: string;
  featureDescription: string;
  videoImage: string;
  videoImageAlt: string;
  videoUrl: string;
  videoModalTitle: string;
  videoPlayLabel: string;
}

export interface PartnerItem {
  name: string;
  logo: string;
  alt: string;
}

export interface PartnersData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: PartnerItem[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface LocationItem {
  label: string;
  href: string;
}

export interface LocationsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  cities: LocationItem[];
}

export interface PricingPlan {
  name: string;
  badge?: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  featured: boolean;
}

export interface PricingData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  plans: PricingPlan[];
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface HealthcarePharmaceuticalsSections {
  Hero: {
    variants: {
      HealthcarePharmaceuticalsHero2: HeroData;
    };
  };
  AboutUs: {
    variants: {
      HealthcarePharmaceuticalsAboutUs2: AboutUsData;
    };
  };
  Services: {
    variants: {
      HealthcarePharmaceuticalsServices2: ServicesData;
    };
  };
  WhyChooseUs: {
    variants: {
      HealthcarePharmaceuticalsWhyChooseUs2: WhyChooseUsData;
    };
  };
  Pricing: {
    variants: {
      HealthcarePharmaceuticalsPricing2: PricingData;
    };
  };
  Partners: {
    variants: {
      HealthcarePharmaceuticalsPartners2: PartnersData;
    };
  };
  Testimonials: {
    variants: {
      HealthcarePharmaceuticalsTestimonials2: TestimonialsData;
    };
  };
  Faq: {
    variants: {
      HealthcarePharmaceuticalsFaq2: FaqData;
    };
  };
  Locations: {
    variants: {
      HealthcarePharmaceuticalsLocations2: LocationsData;
    };
  };
}

export interface PageComponentRef {
  key: keyof HealthcarePharmaceuticalsSections;
  component: string;
}

export interface HealthcarePharmaceuticalsTemplateData {
  common: {
    theme: ThemeConfig;
  };
  categories: {
    HealthcarePharmaceuticals: {
      sections: HealthcarePharmaceuticalsSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
