import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CalendarRange, ShieldCheck, LifeBuoy } from 'lucide-react';

const POINTS = [
  { icon: Users, text: 'Dedicated developers on your team' },
  { icon: CalendarRange, text: 'Sprint or longer engagements' },
  { icon: ShieldCheck, text: 'NDA on every project' },
  { icon: LifeBuoy, text: '30 days of launch support' },
];

export const HireBand: React.FC = () => {
  return (
    <section className="bg-[#F8F9FF] pb-14 md:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:grid-cols-2">
          <img
            src="/brand/office-work.jpg"
            alt="Cravora engineers working together in the Ahmedabad office"
            loading="lazy"
            className="h-64 w-full object-cover lg:h-full"
          />
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand">IT STAFFING</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy">Hire dedicated developers</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Engineers who join your team for a product, a sprint, or a longer engagement. 15+ people, working with clients in 12+ countries.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {POINTS.map((point) => (
                <li key={point.text} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
                    <point.icon className="h-4 w-4" />
                  </span>
                  {point.text}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="mt-6 inline-flex w-fit rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
