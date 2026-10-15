import React from 'react';
import { FolderKanban, Globe, Users, Timer } from 'lucide-react';

const STATS = [
  { value: '50+', label: 'Projects completed', icon: FolderKanban },
  { value: '12+', label: 'Countries served', icon: Globe },
  { value: '15+', label: 'People on the team', icon: Users },
  { value: '98%', label: 'On-time delivery', icon: Timer },
];

export const Stats: React.FC = () => {
  return (
    <section className="bg-[#F8F9FF] py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <stat.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-navy sm:text-3xl">{stat.value}</p>
              <p className="mt-0.5 text-sm text-slate-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
