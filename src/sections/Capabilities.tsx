import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, AppWindow, Smartphone, Boxes, Bot, Cloud, ScanSearch, Store, Users, Layers, Puzzle, type LucideIcon } from 'lucide-react';
import { TechIcon } from '../components/ui/TechIcon';

type Category = 'All' | 'Development' | 'Software Solutions' | 'AI & Automation' | 'E-commerce' | 'Data & Scraping' | 'IT Staffing' | 'Other Services';
type Service = { title: string; category: Exclude<Category, 'All'>; description: string; points: string[]; href: string; icon: LucideIcon; mark?: string; marks?: string[]; tint: string };
const FILTERS: Category[] = ['All', 'Development', 'Software Solutions', 'AI & Automation', 'E-commerce', 'Data & Scraping', 'IT Staffing', 'Other Services'];
const SERVICES: Service[] = [
  { title: 'Web Application Development', category: 'Development', description: 'Custom web software for portals, dashboards, and client-facing products.', points: ['Custom web applications', 'SaaS products', 'Admin panels & dashboards'], href: '/services/web-application-development', icon: AppWindow, marks: ['React', 'Next.js', 'Node.js'], tint: 'bg-blue-50 text-blue-700' },
  { title: 'Mobile App Development', category: 'Development', description: 'iOS and Android apps built for useful, everyday experiences.', points: ['React Native apps', 'Android & iOS', 'Maintenance & support'], href: '/services/mobile-app-development', icon: Smartphone, marks: ['Flutter', 'React Native'], tint: 'bg-emerald-50 text-emerald-700' },
  { title: 'Custom Software', category: 'Software Solutions', description: 'Internal systems shaped around the way your business operates.', points: ['ERP & CRM systems', 'Enterprise applications', 'Workflow automation'], href: '/contact', icon: Boxes, tint: 'bg-indigo-50 text-indigo-700' },
  { title: 'AI & Automation', category: 'AI & Automation', description: 'Practical AI features and automations that remove repetitive work.', points: ['AI assistants', 'Document processing', 'Data analytics'], href: '/services/ai-automation-solutions', icon: Bot, tint: 'bg-violet-50 text-violet-700' },
  { title: 'Odoo Development', category: 'Software Solutions', description: 'Odoo implementation and customization for connected operations.', points: ['Odoo customization', 'Module development', 'Implementation support'], href: '/contact', icon: Puzzle, mark: 'Odoo', tint: 'bg-purple-50 text-purple-700' },
  { title: 'Data & Web Scraping', category: 'Data & Scraping', description: 'Structured data collection for research, monitoring, and internal tools.', points: ['Web scraping', 'Competitor monitoring', 'Data extraction'], href: '/contact', icon: ScanSearch, tint: 'bg-cyan-50 text-cyan-700' },
  { title: 'Cloud & DevOps', category: 'Software Solutions', description: 'Reliable infrastructure, deployment pipelines, and monitoring.', points: ['Cloud infrastructure', 'CI/CD pipelines', 'Monitoring & deployment'], href: '/contact', icon: Cloud, marks: ['AWS', 'Docker', 'Kubernetes'], tint: 'bg-sky-50 text-sky-700' },
  { title: 'E-commerce Solutions', category: 'E-commerce', description: 'Digital commerce experiences and tools for growing online brands.', points: ['Store development', 'Seller automation', 'Integrations'], href: '/contact', icon: Store, tint: 'bg-amber-50 text-amber-700' },
  { title: 'IT Staffing & Consulting', category: 'IT Staffing', description: 'Engineers who join your team for a focused project or longer engagement.', points: ['Dedicated developers', 'Team augmentation', 'Technical consulting'], href: '/contact', icon: Users, tint: 'bg-rose-50 text-rose-700' },
  { title: 'SaaS & MVP Development', category: 'Other Services', description: 'Turn a validated idea into a product that is ready to learn and grow.', points: ['Product architecture', 'MVP development', 'API integrations'], href: '/services/saas-development', icon: Layers, tint: 'bg-slate-100 text-slate-700' },
];

export const Capabilities: React.FC = () => {
  const [filter, setFilter] = useState<Category>('All');
  const visible = filter === 'All' ? SERVICES : SERVICES.filter((service) => service.category === filter);
  return (
    <section className="bg-[#F6F7FB] py-20 sm:py-24" id="services">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">What we do</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">Digital products, built around your business.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">From the first product decision to launch and beyond, bring your technology work together with one experienced team.</p>
          </div>
          <Link to="/contact" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900">Discuss a project <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {FILTERS.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${filter === item ? 'bg-slate-950 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'}`}>{item}</button>)}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((service, index) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="group flex min-h-[270px] flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] sm:p-7">
                <div className="flex items-center justify-between">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${service.tint}`}>{service.mark ? <TechIcon name={service.mark} className="h-5 w-5" /> : <Icon className="h-5 w-5" />}</span>
                  <span className="text-xs font-semibold tabular-nums text-slate-300">0{index + 1}</span>
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{service.category}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                  <div className="flex flex-wrap gap-1.5">{(service.marks || service.points.slice(0, 2)).map((mark) => <span key={mark} className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">{mark}</span>)}</div>
                  <Link to={service.href} aria-label={`Explore ${service.title}`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
