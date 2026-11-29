import React from 'react';
import { Hero } from '../sections/Hero';
import { Capabilities } from '../sections/Capabilities';
import { Process } from '../sections/Process';
import { FAQ } from '../sections/FAQ';
import { CTA } from '../sections/CTA';
import { BrandMarquee } from '../components/ui/BrandMarquee';
import { AboutPreview } from '../sections/AboutPreview';
import { Industries } from '../sections/Industries';
import { WhyCravora } from '../sections/WhyCravora';
import { SEO } from '../components/SEO';
import { getOrganizationSchema } from '../utils/schemaData';

export const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Custom Software, Web & Mobile App Development | Cravora Solutions"
        description="Cravora Solutions helps startups and growing businesses plan, design, and build web applications, mobile apps, SaaS products, and custom software."
        canonical="https://cravorasolutions.com/"
        schema={getOrganizationSchema()}
      />
      <Hero />
      <BrandMarquee />
      <AboutPreview />
      <Capabilities />
      <Process />
      <Industries />
      <WhyCravora />
      <FAQ />
      <CTA />
    </>
  );
};
