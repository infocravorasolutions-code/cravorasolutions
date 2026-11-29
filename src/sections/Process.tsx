import React from 'react';
import { Search, PenTool, Code2, Rocket, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  { number: '01', title: 'Discover', text: 'Understand the business, users, and outcome that matters.', icon: Search },
  { number: '02', title: 'Shape', text: 'Agree the scope, experience, architecture, and roadmap.', icon: PenTool },
  { number: '03', title: 'Build', text: 'Develop in focused milestones, with testing and regular reviews.', icon: Code2 },
  { number: '04', title: 'Launch & grow', text: 'Release confidently, measure, support, and keep improving.', icon: Rocket },
];

export const Process: React.FC = () => (
  <section className="bg-white py-20 sm:py-24" id="process">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">How we work</p><h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">A clear path from idea to impact.</h2><p className="mt-4 text-base leading-7 text-slate-600">No black box. You stay close to the work at every stage.</p></div>
        <Link to="/about/our-process" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">Explore our process <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
      <ol className="mt-12 grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {STEPS.map((step) => <li key={step.number} className="relative">
          <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white"><step.icon className="h-5 w-5" /></span><span className="text-sm font-semibold tabular-nums text-slate-300">{step.number}</span></div>
          <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">{step.title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">{step.text}</p>
        </li>)}
      </ol>
    </div>
  </section>
);
