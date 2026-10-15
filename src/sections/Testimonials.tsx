import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya M.',
    role: 'Founder',
    company: 'HealthTech startup, Singapore',
    content:
      "Cravora didn't just build what we asked for — they pushed back when something wouldn't work and suggested better solutions. That's rare.",
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'James T.',
    role: 'CTO',
    company: 'SaaS company, UK',
    content:
      "We'd been burned by two agencies before. Cravora was different. Honest timelines, weekly updates, no drama.",
    avatar: 'https://images.pexels.com/photos/842980/pexels-photo-842980.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Aarav S.',
    role: 'Co-founder',
    company: 'Fintech startup, India',
    content:
      'They built our entire MVP in 7 weeks. We went live, got our first paying customers, and raised funding — all within 4 months.',
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
];

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const current = testimonials[index];

  return (
    <section className="bg-[#F8F9FF] py-14 md:py-16" id="testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">What Our Clients Say</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item, itemIndex) => (
            <article
              key={item.name}
              className={`rounded-[20px] border bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] ${
                itemIndex === index ? 'border-brand-200' : 'border-slate-200'
              }`}
            >
              <div className="flex gap-1 text-amber-400" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">“{item.content}”</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={item.avatar} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-navy">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}, {item.company}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-2">
          <button type="button" aria-label="Previous testimonial" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white" onClick={() => setIndex((currentIndex) => (currentIndex - 1 + testimonials.length) % testimonials.length)}>
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Next testimonial" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white" onClick={() => setIndex((currentIndex) => (currentIndex + 1) % testimonials.length)}>
            <ChevronRight className="h-4 w-4" />
          </button>
          <p className="ml-2 text-sm text-slate-500">Showing {current.name}</p>
        </div>
      </div>
    </section>
  );
};
