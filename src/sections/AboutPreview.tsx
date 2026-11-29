import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Handshake, Lightbulb, RefreshCw } from 'lucide-react';

const VALUES = [
  { icon: Handshake, title: 'Straightforward collaboration', text: 'Clear conversations, honest feedback, and shared decisions.' },
  { icon: Lightbulb, title: 'Engineering with purpose', text: 'Technology choices guided by your product and business goals.' },
  { icon: RefreshCw, title: 'Built for the long term', text: 'A team that can keep improving the product after launch.' },
];

export const AboutPreview: React.FC = () => (
  <section className="bg-white py-20 sm:py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:px-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">A partner from day one</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Technology should move your business forward.</h2>
        <p className="mt-6 text-base leading-8 text-slate-600">Cravora helps businesses turn ideas into dependable digital products. We plan the architecture, design the experience, build the software, and stay involved as it grows.</p>
        <div className="mt-9 space-y-6">
          {VALUES.map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><item.icon className="h-5 w-5" /></span>
              <div><h3 className="text-base font-semibold text-slate-950">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{item.text}</p></div>
            </div>
          ))}
        </div>
        <Link to="/about" className="mt-9 inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-600 hover:text-indigo-700">Meet Cravora <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
      <div className="relative">
        <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-indigo-50" />
        <img src="/brand/office-work.jpg" alt="Cravora team collaborating on a project" loading="lazy" className="aspect-[5/4] w-full rounded-[1.5rem] object-cover shadow-[0_24px_60px_rgba(15,23,42,0.12)]" />
        <div className="absolute -bottom-5 left-5 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-lg sm:left-8"><p className="text-sm font-semibold text-slate-950">One connected team</p><p className="mt-1 text-xs text-slate-500">Strategy · Design · Engineering</p></div>
      </div>
    </div>
  </section>
);
