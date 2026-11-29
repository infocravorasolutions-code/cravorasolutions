import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Stethoscope, GraduationCap, ShoppingBag, Plane, Factory, Truck, Utensils, Share2, Briefcase, ArrowUpRight } from 'lucide-react';

const INDUSTRIES = [
  { name: 'Real Estate', path: '/industries/real-estate', icon: Building2 },
  { name: 'Healthcare', path: '/industries/healthcare', icon: Stethoscope },
  { name: 'Education', path: '/industries/edtech', icon: GraduationCap },
  { name: 'E-commerce', path: '/industries/ecommerce', icon: ShoppingBag },
  { name: 'Travel & Hospitality', icon: Plane },
  { name: 'Manufacturing', icon: Factory },
  { name: 'Logistics', icon: Truck },
  { name: 'Food & Beverage', icon: Utensils },
  { name: 'Social Platforms', icon: Share2 },
  { name: 'Professional Services', icon: Briefcase },
];

export const Industries: React.FC = () => (
  <section className="bg-[#F6F7FB] py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Who we work with</p><h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">Technology for the industries shaping tomorrow.</h2><p className="mt-4 text-base leading-7 text-slate-600">We adapt the product and the process to the needs of the people using it.</p></div>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {INDUSTRIES.map((item) => {
          const Icon = item.icon;
          const content = <><Icon className="h-5 w-5 text-indigo-600" /><span className="text-sm font-medium text-slate-800">{item.name}</span>{item.path && <ArrowUpRight className="ml-auto h-4 w-4 text-slate-300" />}</>;
          const className = "flex min-h-[68px] items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md";
          return item.path ? <Link key={item.name} to={item.path} className={className}>{content}</Link> : <div key={item.name} className={className}>{content}</div>;
        })}
      </div>
    </div>
  </section>
);
