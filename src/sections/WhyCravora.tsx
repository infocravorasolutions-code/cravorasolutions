import React from 'react';
import { FolderKanban, Users, Globe, MessageSquare, Timer, LifeBuoy, ShieldCheck } from 'lucide-react';

const POINTS = [
  { text: '50+ projects delivered', icon: FolderKanban },
  { text: 'Experienced development team', icon: Users },
  { text: 'Trusted by businesses in 12+ countries', icon: Globe },
  { text: 'Transparent communication', icon: MessageSquare },
  { text: '98% on-time delivery', icon: Timer },
  { text: 'Support after launch', icon: LifeBuoy },
  { text: 'NDA on every project', icon: ShieldCheck },
];

const CALENDLY = 'https://calendly.com/info-cravorasolutions/30min';

export const WhyCravora: React.FC = () => {
  return (
    <section className="bg-[#F8F9FF] py-14 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy">Why Choose Cravora Solutions?</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {POINTS.map((point) => (
              <li key={point.text} className="flex items-center gap-2.5 text-sm text-slate-700">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
                  <point.icon className="h-4 w-4" />
                </span>
                {point.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center rounded-[20px] bg-gradient-to-br from-navy to-brand p-6 text-white sm:p-8">
          <h3 className="text-2xl font-bold">Ready to Build Your Next Project?</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/80">
            Share your idea with us and we&apos;ll help you turn it into reality.
          </p>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-fit rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-brand-50"
          >
            Get a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
};
