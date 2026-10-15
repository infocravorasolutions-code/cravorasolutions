import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Handshake, Lightbulb, RefreshCw } from 'lucide-react';

const VALUES = [
  { icon: Handshake, title: 'Client-First Approach', text: 'If an idea has a flaw, we say so before it costs you time.' },
  { icon: Lightbulb, title: 'Innovative Solutions', text: 'We pick the stack that fits the product, not the one that is easiest for us.' },
  { icon: RefreshCw, title: 'Long-Term Partnership', text: 'Software that can grow with you, plus support after launch.' },
];

export const AboutPreview: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Your Technology Partner for Long-Term Growth</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Cravora helps businesses turn ideas into scalable digital products. We plan the architecture first, build web, mobile, and SaaS software, and stay involved after launch.
          </p>
          <div className="mt-6 grid gap-3">
            {VALUES.map((item) => (
              <div key={item.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-[#F8F9FF] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-700">
            More About Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-hidden rounded-[20px] border border-slate-200 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
          <img
            src="/brand/office-work.jpg"
            alt="Cravora team at work in the Ahmedabad office"
            loading="lazy"
            className="h-full max-h-[460px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
