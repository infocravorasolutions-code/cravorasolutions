import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'What types of projects do you work on?',
    answer: 'Custom web applications, mobile apps, SaaS products, MVPs, and AI tools for startups and growing businesses.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Most projects take 6–16 weeks. A focused MVP is often 6–10 weeks. A full SaaS platform is usually 14–20 weeks. You get the timeline before work starts.',
  },
  {
    question: 'Do you provide ongoing support after launch?',
    answer: 'Every project includes 30 days of post-launch support. After that, monthly retainers cover maintenance and new features.',
  },
  {
    question: 'How do you ensure data security?',
    answer: 'Every project starts with an NDA. Your ideas stay with the team working on the engagement.',
  },
  {
    question: 'Can you work with our existing development team?',
    answer: 'Yes. We regularly extend or integrate with systems a client already has, and we can work alongside an in-house team.',
  },
  {
    question: 'Do you provide dedicated developers?',
    answer: 'Yes. About 60% of our clients are non-technical founders, and we handle the build from architecture through deployment. We also work with teams that already have engineers.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8F9FF] py-14 md:py-16" id="faq">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Frequently Asked Questions</h2>
        <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-[20px] border border-slate-200 bg-white">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="text-sm font-semibold text-navy sm:text-base">{item.question}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
                </button>
                <div className={`grid transition-[grid-template-rows] duration-200 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
