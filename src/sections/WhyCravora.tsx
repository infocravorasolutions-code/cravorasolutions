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

export const WhyCravora: React.FC = () => {
  return (
    <section className="bg-[#F7F8FC] py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.045)] sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">The Cravora difference</p>
          <h2 className="mt-3 max-w-lg text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">A technology partner, not just a project vendor.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Good software comes from understanding the people and processes behind it. We keep the work collaborative, practical, and focused on the outcome.
          </p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {POINTS.map((point) => (
              <li key={point.text} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <point.icon className="h-4 w-4" />
                </span>
                <span className="pt-1">{point.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#111827] p-7 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-indigo-200">
              <FolderKanban className="h-5 w-5" />
            </span>
            <h3 className="mt-8 max-w-md text-3xl font-bold tracking-tight sm:text-4xl">Have a challenge worth solving?</h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Tell us what you are trying to achieve. We will help you work through the options and shape a sensible next step.
            </p>
          </div>
          <Link to="/contact" className="relative mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-50">
            Start a conversation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
