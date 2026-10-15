import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppWindow,
  Smartphone,
  Boxes,
  Building2,
  Bot,
  ScanSearch,
  Store,
  Layers,
  Cloud,
  Users,
  Wrench,
  FileText,
  Brain,
  BarChart3,
  Workflow,
  LayoutDashboard,
  Puzzle,
  LifeBuoy,
  Eye,
  Database,
  Search,
  Tags,
  Rocket,
  Cable,
  Server,
  GitBranch,
  Activity,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { TechIcon } from './TechIcon';

type SubItem = {
  name: string;
  href: string;
  mark?: string;
  icon: LucideIcon;
};

export type ServiceMenuEntry = {
  name: string;
  href: string;
  summary: string;
  icon: LucideIcon;
  tile: string;
  items: SubItem[];
};

export const SERVICE_MENU: ServiceMenuEntry[] = [
  {
    name: 'Web Application Development',
    href: '/services/web-application-development',
    summary: 'Custom web software for portals, dashboards, and products.',
    icon: AppWindow,
    tile: 'bg-blue-500',
    items: [
      { name: 'React.js Application Development', href: '/services/web-application-development', mark: 'React', icon: AppWindow },
      { name: 'Next.js Application Development', href: '/services/web-application-development', mark: 'Next.js', icon: AppWindow },
      { name: 'Vue.js Application Development', href: '/services/web-application-development', mark: 'Vue.js', icon: AppWindow },
      { name: 'TypeScript Application Development', href: '/services/web-application-development', mark: 'TypeScript', icon: AppWindow },
      { name: 'Node.js Application Development', href: '/services/web-application-development', mark: 'Node.js', icon: AppWindow },
      { name: 'Python Application Development', href: '/services/web-application-development', mark: 'Python', icon: AppWindow },
      { name: 'Django Application Development', href: '/services/web-application-development', mark: 'Django', icon: AppWindow },
      { name: 'Laravel (PHP) Application Development', href: '/services/web-application-development', mark: 'Laravel', icon: AppWindow },
    ],
  },
  {
    name: 'Mobile Application Development',
    href: '/services/mobile-app-development',
    summary: 'iOS, Android, and cross-platform apps with Flutter and React Native.',
    icon: Smartphone,
    tile: 'bg-rose-500',
    items: [
      { name: 'Flutter App Development', href: '/services/mobile-app-development', mark: 'Flutter', icon: Smartphone },
      { name: 'React Native App Development', href: '/services/mobile-app-development', mark: 'React Native', icon: Smartphone },
      { name: 'iOS App Development', href: '/services/mobile-app-development', mark: 'iOS', icon: Smartphone },
      { name: 'Android App Development', href: '/services/mobile-app-development', mark: 'Android', icon: Smartphone },
      { name: 'App Maintenance & Support', href: '/services/mobile-app-development', icon: Wrench },
    ],
  },
  {
    name: 'Custom Software Development',
    href: '/contact',
    summary: 'Internal systems built around how your business actually operates.',
    icon: Boxes,
    tile: 'bg-amber-500',
    items: [
      { name: 'ERP & CRM', href: '/contact', icon: Boxes },
      { name: 'Enterprise Applications', href: '/contact', icon: Building2 },
      { name: 'Workflow Automation', href: '/contact', icon: Workflow },
      { name: 'Admin Panels & Dashboards', href: '/services/web-application-development', icon: LayoutDashboard },
    ],
  },
  {
    name: 'AI / ML Development',
    href: '/services/ai-automation-solutions',
    summary: 'Practical AI inside products and workflows, from chat to document processing.',
    icon: Bot,
    tile: 'bg-emerald-500',
    items: [
      { name: 'AI Chatbots', href: '/services/ai-automation-solutions', icon: Bot },
      { name: 'Document Q&A', href: '/services/ai-automation-solutions', icon: FileText },
      { name: 'Machine Learning', href: '/services/ai-automation-solutions', icon: Brain },
      { name: 'Data Analytics & Prediction', href: '/services/ai-automation-solutions', icon: BarChart3 },
    ],
  },
  {
    name: 'Odoo Development',
    href: '/contact',
    summary: 'Customization and implementation for teams standardizing operations on Odoo.',
    icon: Puzzle,
    tile: 'bg-purple-600',
    items: [
      { name: 'Odoo Customization', href: '/contact', mark: 'Odoo', icon: Puzzle },
      { name: 'Module Development', href: '/contact', mark: 'Odoo', icon: Puzzle },
      { name: 'Implementation & Support', href: '/contact', icon: LifeBuoy },
    ],
  },
  {
    name: 'Web Scraping',
    href: '/contact',
    summary: 'Structured data collection for research, monitoring, and internal tools.',
    icon: ScanSearch,
    tile: 'bg-violet-500',
    items: [
      { name: 'Web Scraping', href: '/contact', icon: ScanSearch },
      { name: 'Competitor Monitoring', href: '/contact', icon: Eye },
      { name: 'Data Extraction', href: '/contact', icon: Database },
    ],
  },
  {
    name: 'Amazon Seller Tools',
    href: '/contact',
    summary: 'Automation around seller operations, research, and price tracking.',
    icon: Store,
    tile: 'bg-orange-500',
    items: [
      { name: 'Seller Automation', href: '/contact', icon: Store },
      { name: 'Product Research', href: '/contact', icon: Search },
      { name: 'Price Monitoring', href: '/contact', icon: Tags },
    ],
  },
  {
    name: 'Cloud & DevOps',
    href: '/contact',
    summary: 'Cloud hosting, pipelines, and deployment for the products we build.',
    icon: Cloud,
    tile: 'bg-sky-500',
    items: [
      { name: 'AWS Infrastructure', href: '/contact', mark: 'AWS', icon: Cloud },
      { name: 'Google Cloud', href: '/contact', mark: 'Google Cloud', icon: Cloud },
      { name: 'Docker & Kubernetes', href: '/contact', mark: 'Docker', icon: Server },
      { name: 'CI/CD Pipelines', href: '/contact', mark: 'GitHub Actions', icon: GitBranch },
    ],
  },
  {
    name: 'IT Staffing & Consulting',
    href: '/contact',
    summary: 'Engineers who join your team for a product, a sprint, or a longer engagement.',
    icon: Users,
    tile: 'bg-pink-500',
    items: [
      { name: 'Dedicated Developers', href: '/contact', icon: Users },
      { name: 'Team Augmentation', href: '/contact', icon: Users },
      { name: 'Project-Based Hiring', href: '/contact', icon: Activity },
    ],
  },
  {
    name: 'Other Services',
    href: '/services/saas-development',
    summary: 'SaaS platforms, MVPs, and API integrations alongside the work above.',
    icon: Layers,
    tile: 'bg-slate-600',
    items: [
      { name: 'SaaS Development', href: '/services/saas-development', icon: Layers },
      { name: 'MVP Development', href: '/services/mvp-development', icon: Rocket },
      { name: 'API Integrations', href: '/contact', icon: Cable },
    ],
  },
];

const ORBIT = ['React', 'Next.js', 'Node.js', 'Python', 'Flutter', 'Docker'];

const ASSURANCES = [
  'NDA on every engagement',
  '30 days of launch support',
  '98% on-time delivery',
  'Flexible engagement model',
  'Weekly progress updates',
  'Dedicated or project-based teams',
];

function TechOrbit() {
  return (
    <div className="relative mx-auto h-56 w-56">
      <div className="absolute inset-8 rounded-full border border-dashed border-slate-300" />
      {ORBIT.map((name, index) => {
        const angle = (index / ORBIT.length) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + Math.cos(angle) * 42;
        const top = 50 + Math.sin(angle) * 42;
        return (
          <div
            key={name}
            className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm"
            style={{ left: `${left}%`, top: `${top}%` }}
            title={name}
          >
            <TechIcon name={name} className="h-6 w-6" />
          </div>
        );
      })}
      <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-navy text-xs font-bold text-white shadow-md">
        AI
      </div>
    </div>
  );
}

export const ServicesMenu: React.FC = () => {
  const [active, setActive] = useState(0);
  const service = SERVICE_MENU[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
      <div className="grid grid-cols-[250px_minmax(0,1fr)]">
        <div className="border-r border-slate-200 bg-slate-50 p-3">
          <p className="px-2 pt-1 text-sm font-bold text-navy">Cravora Services</p>
          <p className="px-2 pb-2 text-xs text-slate-500">Custom software, built with you</p>
          <div className="space-y-0.5">
            {SERVICE_MENU.map((item, index) => {
              const Icon = item.icon;
              const selected = index === active;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={`flex items-center gap-2.5 rounded-xl px-2 py-2 text-left text-[13px] font-medium leading-tight ${
                    selected ? 'bg-white text-navy shadow-sm' : 'text-slate-600 hover:bg-white/80'
                  }`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${item.tile}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="grid gap-2 px-6 py-5 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div>
              <h3 className="text-lg font-bold text-navy">{service.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{service.summary}</p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {service.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="flex items-center gap-2.5 rounded-xl px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                        {item.mark ? <TechIcon name={item.mark} className="h-4 w-4" /> : <Icon className="h-4 w-4 text-slate-500" />}
                      </span>
                      <span className="leading-snug">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="hidden items-center justify-center lg:flex">
              <TechOrbit />
            </div>
          </div>

          <div className="mt-auto bg-[#1d4ed8] px-6 py-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-base font-bold">Hire dedicated developers</p>
                <p className="text-sm text-blue-100">50+ projects delivered for teams in 12+ countries.</p>
              </div>
              <Link to="/contact" className="inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#1d4ed8] hover:bg-blue-50">
                Get a Quote
              </Link>
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ASSURANCES.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-blue-50">
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
