import React from 'react';
import { Link } from 'react-router-dom';

const PEOPLE = [
  {
    name: 'Darshan Patel',
    role: 'Founder',
    image: '/brand/Darshan-profile.jpeg',
  },
  {
    name: 'Mohit Rathod',
    role: 'Co-Founder & CTO',
    image: '/brand/mohit-profile.jpg',
  },
  {
    name: 'Dev Patel',
    role: 'Co-Founder & Head of Operations',
    image: '/brand/Dev-profile.jpg',
  },
  {
    name: 'Ankit Soni',
    role: 'Sales Head',
    image: '/brand/Ankit-profile.jpg',
  },
];

export const TeamStrip: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Meet the People Behind Cravora</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">The founders and leaders who run client work, engineering, and delivery.</p>
          </div>
          <Link to="/about/team" className="text-sm font-semibold text-brand hover:text-brand-700">View the team</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PEOPLE.map((person) => (
            <Link key={person.name} to="/about/team" className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <img src={person.image} alt={person.name} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-navy">{person.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{person.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
