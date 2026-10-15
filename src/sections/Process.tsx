import React from 'react';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

const STEPS = [
  { number: '01', title: 'Discover & Plan', text: 'Understand goals and define the roadmap.', icon: Search },
  { number: '02', title: 'Design & Prototype', text: 'Create user-centric designs and prototypes.', icon: PenTool },
  { number: '03', title: 'Develop & Test', text: 'Build, test, and keep improving the product.', icon: Code2 },
  { number: '04', title: 'Deploy & Support', text: 'Launch, then stay on for ongoing support.', icon: Rocket },
];

export const Process: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-16" id="process">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">From Idea to Impact</h2>
        <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-200 md:block" />
          {STEPS.map((step) => (
            <li key={step.number} className="relative rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                <step.icon className="h-4 w-4" />
              </span>
              <p className="mt-4 text-xs font-bold tracking-wide text-brand">{step.number}</p>
              <h3 className="mt-1 text-base font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
