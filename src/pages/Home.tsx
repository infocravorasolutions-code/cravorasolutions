import React from 'react';
import { Hero } from '../sections/Hero';
import { Capabilities } from '../sections/Capabilities';
import { Process } from '../sections/Process';
import { CaseStudies } from '../sections/CaseStudies';
import { Testimonials } from '../sections/Testimonials';
import { FAQ } from '../sections/FAQ';
import { CTA } from '../sections/CTA';
import { BrandMarquee } from '../components/ui/BrandMarquee';
import { Stats } from '../sections/Stats';
import { AboutPreview } from '../sections/AboutPreview';
import { Industries } from '../sections/Industries';
import { TechStack } from '../sections/TechStack';
import { WhyCravora } from '../sections/WhyCravora';
import { TeamStrip } from '../sections/TeamStrip';
import { HireBand } from '../sections/HireBand';
import { HomeInsights } from '../sections/HomeInsights';
import { SEO } from '../components/SEO';
import { getOrganizationSchema } from '../utils/schemaData';

export const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="IT Solutions & Custom Software Development | Cravora Solutions"
        description="Cravora Solutions builds web, mobile, and custom software that helps businesses streamline operations and grow. 50+ projects across 12+ countries."
        canonical="https://cravorasolutions.com/"
        schema={getOrganizationSchema()}
      />
      <Hero />
      <BrandMarquee />
      <Stats />
      <AboutPreview />
      <Capabilities />
      <HireBand />
      <Process />
      <CaseStudies />
      <Industries />
      <Testimonials />
      <TechStack />
      <WhyCravora />
      <TeamStrip />
      <HomeInsights />
      <FAQ />
      <CTA />
    </>
  );
};
