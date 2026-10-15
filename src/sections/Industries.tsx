import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Stethoscope, GraduationCap, ShoppingBag, Plane, Factory, Truck, Utensils, Share2, Briefcase } from 'lucide-react';

const INDUSTRIES = [
  { name: 'Real Estate', path: '/industries/real-estate', icon: Building2, tint: 'bg-violet-100 text-violet-600' },
  { name: 'Healthcare', path: '/industries/healthcare', icon: Stethoscope, tint: 'bg-rose-100 text-rose-600' },
  { name: 'Education', path: '/industries/edtech', icon: GraduationCap, tint: 'bg-amber-100 text-amber-600' },
  { name: 'E-Commerce', path: '/industries/ecommerce', icon: ShoppingBag, tint: 'bg-emerald-100 text-emerald-600' },
  { name: 'Travel & Hospitality', icon: Plane, tint: 'bg-sky-100 text-sky-600' },
  { name: 'Manufacturing', icon: Factory, tint: 'bg-slate-200 text-slate-700' },
  { name: 'Logistics & Transport', icon: Truck, tint: 'bg-orange-100 text-orange-600' },
  { name: 'Food & Beverages', icon: Utensils, tint: 'bg-red-100 text-red-600' },
  { name: 'Social Media', icon: Share2, tint: 'bg-indigo-100 text-indigo-600' },
  { name: 'Professional Services', icon: Briefcase, tint: 'bg-blue-100 text-blue-600' },
];

export const Industries: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Industries We Serve</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            const body = (
              <>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.tint}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-navy">{item.name}</span>
              </>
            );
            const className = 'flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8F9FF] px-4 py-4';
            return item.path ? (
              <Link key={item.name} to={item.path} className={`${className} hover:border-brand-200`}>
                {body}
              </Link>
            ) : (
              <div key={item.name} className={className}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
