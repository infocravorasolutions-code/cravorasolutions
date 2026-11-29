import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderKanban, LifeBuoy, MessageSquare, ShieldCheck, Users, Workflow, Wrench } from 'lucide-react';

const POINTS = [
  { text: 'A team that works alongside yours', icon: Users },
  { text: 'Clear milestones and communication', icon: MessageSquare },
  { text: 'Solutions shaped around your workflow', icon: Workflow },
  { text: 'Thoughtful engineering and documentation', icon: FolderKanban },
  { text: 'Security-minded development practices', icon: ShieldCheck },
  { text: 'Support and iteration after launch', icon: LifeBuoy },
  { text: 'Flexible project and team engagement', icon: Wrench },
];

export const WhyCravora: React.FC = () => (
  <section className="bg-white py-20 sm:py-24">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-20 lg:px-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">The Cravora difference</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">A technology partner, not just a project vendor.</h2>
        <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">Good software starts with understanding the people and processes behind it. We keep the work collaborative, practical, and focused on the outcome.</p>
        <ul className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {POINTS.map((point) => <li key={point.text} className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><point.icon className="h-4 w-4" /></span><span className="pt-1 text-sm leading-6 text-slate-700">{point.text}</span></li>)}
        </ul>
      </div>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-950 p-8 text-white sm:p-10">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="relative"><span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-indigo-200"><FolderKanban className="h-5 w-5" /></span><h3 className="mt-9 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Have a challenge worth solving?</h3><p className="mt-4 text-sm leading-7 text-slate-300">Tell us what you are trying to achieve. We’ll help you work through the options and shape a sensible next step.</p><Link to="/contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-50">Start a conversation <ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
    </div>
  </section>
);
