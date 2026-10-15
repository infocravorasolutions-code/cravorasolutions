import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const STUDIES = [
  {
    title: 'FinTrack — Real-time Wealth Dashboard',
    category: 'Fintech',
    result: '40% reduction in support calls; Series A secured.',
    image: '/brand/fintrack-ui.jpg',
  },
  {
    title: 'MediBook — Clinic Management System',
    category: 'Healthcare',
    result: '60% decrease in no-shows; 25,000+ bookings in 6 months.',
    image: '/brand/medibook-ui.jpg',
  },
  {
    title: 'LearnLoop — Multi-tenant LMS',
    category: 'EdTech',
    result: 'Launched with 3,000+ students; scaled to 50+ schools.',
    image: '/brand/learnloop-ui.jpg',
  },
  {
    title: 'PropView — Real Estate CRM',
    category: 'PropTech',
    result: '30% increase in lead conversion rate.',
    image: '/brand/propview-ui.jpg',
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section className="bg-[#F8F9FF] py-14 md:py-16" id="work">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Real Projects. Real Results.</h2>
          <Link to="/case-studies" className="text-sm font-semibold text-brand hover:text-brand-700">
            View All Case Studies
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {STUDIES.map((study) => (
            <Link key={study.title} to="/case-studies" className="group overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <img src={study.image} alt={`${study.title} interface`} loading="lazy" className="h-52 w-full bg-slate-50 object-cover object-top" />
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand">{study.category}</p>
                  <h3 className="mt-1 text-lg font-semibold text-navy">{study.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{study.result}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-navy group-hover:border-brand group-hover:text-brand">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
