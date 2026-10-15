import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AppWindow, Smartphone, Boxes, Bot, Cloud, ScanSearch, Store, Users, Layers, Puzzle, type LucideIcon } from 'lucide-react';
import { TechIcon } from '../components/ui/TechIcon';

type Category = 'All' | 'Development' | 'Software Solutions' | 'AI & Automation' | 'E-commerce' | 'Data & Scraping' | 'IT Staffing' | 'Other Services';

type Service = {
  title: string;
  category: Exclude<Category, 'All'>;
  description: string;
  points: string[];
  href: string;
  icon: LucideIcon;
  mark?: string;
  marks?: string[];
  tint: string;
};

const FILTERS: Category[] = ['All', 'Development', 'Software Solutions', 'AI & Automation', 'E-commerce', 'Data & Scraping', 'IT Staffing', 'Other Services'];

const SERVICES: Service[] = [
  {
    title: 'Web Application Development',
    category: 'Development',
    description: 'Custom web software for portals, dashboards, and client-facing products.',
    points: ['Custom Web Applications', 'SaaS Product Development', 'Admin Panels & Dashboards'],
    href: '/services/web-application-development',
    icon: AppWindow,
    marks: ['React', 'Next.js', 'Node.js', 'TypeScript'],
    tint: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Mobile App Development',
    category: 'Development',
    description: 'iOS and Android apps, including cross-platform builds with Flutter and React Native.',
    points: ['React Native', 'Android & iOS', 'App Maintenance & Support'],
    href: '/services/mobile-app-development',
    icon: Smartphone,
    marks: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
    tint: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Custom Software Development',
    category: 'Software Solutions',
    description: 'Internal systems built around how your business actually operates.',
    points: ['ERP & CRM', 'Enterprise Applications', 'Workflow Automation'],
    href: '/contact',
    icon: Boxes,
    tint: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'AI / ML Development',
    category: 'AI & Automation',
    description: 'Practical AI inside products and workflows, from chat to document processing.',
    points: ['AI Chatbots', 'Machine Learning', 'Data Analytics & Prediction'],
    href: '/services/ai-automation-solutions',
    icon: Bot,
    tint: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Odoo Development',
    category: 'Software Solutions',
    description: 'Customization and implementation for teams standardizing operations on Odoo.',
    points: ['Odoo Customization', 'Module Development', 'Implementation & Support'],
    href: '/contact',
    icon: Puzzle,
    mark: 'Odoo',
    tint: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'Web Scraping & Data Solutions',
    category: 'Data & Scraping',
    description: 'Structured data collection for research, monitoring, and internal tools.',
    points: ['Web Scraping', 'Competitor Monitoring', 'Data Extraction'],
    href: '/contact',
    icon: ScanSearch,
    tint: 'bg-cyan-50 text-cyan-600',
  },
  {
    title: 'Cloud & DevOps',
    category: 'Software Solutions',
    description: 'Cloud hosting, pipelines, and deployment for the products we build.',
    points: ['Cloud Infrastructure', 'CI/CD', 'Monitoring & Deployment'],
    href: '/contact',
    icon: Cloud,
    marks: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes'],
    tint: 'bg-sky-50 text-sky-600',
  },
  {
    title: 'Amazon Seller Tools',
    category: 'E-commerce',
    description: 'Automation around seller operations, research, and price tracking.',
    points: ['Seller Automation', 'Product Research', 'Price Monitoring'],
    href: '/contact',
    icon: Store,
    tint: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'IT Staffing & Consulting',
    category: 'IT Staffing',
    description: 'Engineers who join your team for a product, a sprint, or a longer engagement.',
    points: ['Dedicated Developers', 'Team Augmentation', 'Project-Based Hiring'],
    href: '/contact',
    icon: Users,
    tint: 'bg-rose-50 text-rose-600',
  },
  {
    title: 'Other Services',
    category: 'Other Services',
    description: 'SaaS platforms, MVPs, and API integrations that sit alongside the work above.',
    points: ['SaaS Development', 'MVP Development', 'API Integrations'],
    href: '/services/saas-development',
    icon: Layers,
    tint: 'bg-slate-100 text-slate-700',
  },
];

export const Capabilities: React.FC = () => {
  const [filter, setFilter] = useState<Category>('All');
  const visible = filter === 'All' ? SERVICES : SERVICES.filter((service) => service.category === filter);

  return (
    <section className="bg-[#F8F9FF] py-14 md:py-16" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">End-to-End Digital Solutions</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            From idea to execution, we provide complete technology solutions to help your business grow faster and work smarter.
          </p>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${
                filter === item ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-200'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="flex flex-col rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${service.tint}`}>
                    {service.mark ? <TechIcon name={service.mark} className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{service.category}</p>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                {service.marks && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.marks.map((mark) => (
                      <span key={mark} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600">
                        <TechIcon name={mark} className="h-3.5 w-3.5" />
                        {mark}
                      </span>
                    ))}
                  </div>
                )}
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-brand">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <Link to={service.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-700">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
