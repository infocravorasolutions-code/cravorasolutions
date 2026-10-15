import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AppWindow, Smartphone, Boxes, Bot, Layers, Globe, type LucideIcon } from 'lucide-react';
import { TechIcon } from '../components/ui/TechIcon';

const CALENDLY = 'https://calendly.com/info-cravorasolutions/30min';

const FLOATING = [
  { name: 'React', className: 'left-[4%] top-10 lg:left-[6%]' },
  { name: 'Python', className: 'right-[4%] top-16 lg:right-[7%]' },
  { name: 'Next.js', className: 'left-[7%] top-[46%] hidden xl:flex' },
  { name: 'Node.js', className: 'right-[8%] top-[48%] hidden xl:flex' },
];

const SERVICES: { icon: LucideIcon; label: string }[] = [
  { icon: AppWindow, label: 'Web Application Development' },
  { icon: Smartphone, label: 'Mobile App Development' },
  { icon: Boxes, label: 'Custom Software' },
  { icon: Bot, label: 'AI & Automation' },
  { icon: Layers, label: 'SaaS & MVP Development' },
  { icon: Globe, label: 'Teams in 12+ Countries' },
];

const LOGOS = ['React', 'Node.js', 'Next.js', 'Django', 'Python', 'Laravel', 'Flutter', 'TypeScript'];

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#EEF3FF]">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-100/80 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-100 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-40"
        style={{
          backgroundImage: 'linear-gradient(135deg, transparent 40%, rgba(99,102,241,0.08) 40%, rgba(99,102,241,0.08) 42%, transparent 42%)',
          backgroundSize: '28px 28px',
        }}
      />

      {FLOATING.map((item) => (
        <div
          key={item.name}
          className={`absolute z-10 hidden items-center gap-2 rounded-full border border-white bg-white/90 px-3 py-2 text-sm font-semibold text-navy shadow-[0_8px_24px_rgba(15,23,42,0.08)] lg:flex ${item.className}`}
        >
          <TechIcon name={item.name} className="h-5 w-5" />
          {item.name}
        </div>
      ))}

      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-14 text-center sm:px-6 lg:pt-20">
        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-brand">Custom Web, Mobile &amp; AI Software,</span>
          <br />
          <span className="text-navy">Development Company</span>
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Cravora builds web applications, mobile apps, and custom software for startups and growing businesses. 50+ projects delivered for teams in 12+ countries.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-600"
          >
            Book a Free Consultation
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/case-studies"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            View Our Work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:hidden">
          {FLOATING.map((item) => (
            <li key={item.name} className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm">
              <TechIcon name={item.name} className="h-4 w-4" />
              {item.name}
            </li>
          ))}
        </ul>
      </div>

      <ul className="relative mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 pb-8 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
        {SERVICES.map((item) => (
          <li key={item.label} className="flex flex-col items-center text-center">
            <item.icon className="h-8 w-8 text-navy" strokeWidth={1.5} />
            <span className="mt-3 max-w-[9rem] text-sm font-medium leading-snug text-slate-700">{item.label}</span>
          </li>
        ))}
      </ul>

      <ul className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3 px-4 pb-12">
        {LOGOS.map((name) => (
          <li key={name} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white shadow-sm" title={name}>
            <TechIcon name={name} className="h-6 w-6" />
          </li>
        ))}
      </ul>
    </section>
  );
};
