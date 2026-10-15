import React, { useState } from 'react';
import { TechIcon } from '../components/ui/TechIcon';

const GROUPS = [
  { name: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Node.js', 'Python', 'Django', 'FastAPI', 'Laravel'] },
  { name: 'Mobile', items: ['Flutter', 'React Native', 'Swift', 'Kotlin'] },
  { name: 'Cloud & DevOps', items: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'GitHub Actions'] },
  { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { name: 'Tools', items: ['Stripe', 'Firebase', 'LangChain', 'n8n'] },
];

const ALL = { name: 'All', items: GROUPS.flatMap((group) => group.items) };
const TABS = [ALL, ...GROUPS];

export const TechStack: React.FC = () => {
  const [active, setActive] = useState(0);
  const group = TABS[active];

  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Our Technology Stack</h2>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {TABS.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${
                index === active ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {group.items.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8F9FF] px-4 py-3.5 text-sm font-semibold text-navy">
              <TechIcon name={item} className="h-7 w-7 shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
