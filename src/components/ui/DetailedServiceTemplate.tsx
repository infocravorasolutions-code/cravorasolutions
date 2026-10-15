import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  CheckCircle,
  AlertCircle,
  Loader2,
  AppWindow,
  Smartphone,
  Boxes,
  Bot,
  Layers,
  Globe,
  Search,
  PenTool,
  Code2,
  Rocket,
  FolderKanban,
  Users,
  Timer,
  ShieldCheck,
  Building2,
  Stethoscope,
  GraduationCap,
  ShoppingBag,
  Plane,
  Factory,
  Truck,
  Utensils,
  Share2,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';
import { SEO } from '../SEO';
import { TechIcon } from './TechIcon';
import { TECH_MARKS } from './techMarks';
import { mailService } from '../../services/mailService';
import { getServiceSchema, getFAQSchema, getBreadcrumbSchema } from '../../utils/schemaData';

interface FaqItem {
  question: string;
  answer: string;
}

export interface DetailedServiceTemplateProps {
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle?: string;
  heroDescription: string;
  answerSummary?: string;
  canonicalPath?: string;
  buildSectionTitle: string;
  buildItems: string[];
  secondarySectionTitle?: string;
  secondarySectionContent?: React.ReactNode;
  problemTitle?: string;
  problemContent?: React.ReactNode;
  solutionTitle?: string;
  solutionContent?: React.ReactNode;
  techStack?: { category: string; items: string }[];
  faqs?: FaqItem[];
  ctaText: string;
  ctaLink?: string;
  highlights?: string[];
  marks?: string[];
  image?: string;
}

const CALENDLY = 'https://calendly.com/info-cravorasolutions/30min';

const FLOAT_POS = [
  'left-[3%] top-8 lg:left-[5%]',
  'right-[3%] top-16 lg:right-[6%]',
  'left-[6%] top-[46%] hidden xl:flex',
  'right-[7%] top-[48%] hidden xl:flex',
];

const HIGHLIGHT_ICONS: LucideIcon[] = [AppWindow, Smartphone, Boxes, Bot, Layers, Globe];

const CARD_TINTS = [
  'bg-sky-50 text-sky-600',
  'bg-violet-50 text-violet-600',
  'bg-amber-50 text-amber-700',
  'bg-emerald-50 text-emerald-600',
  'bg-rose-50 text-rose-600',
  'bg-indigo-50 text-indigo-600',
];

const STATS = [
  { value: '50+', label: 'Projects delivered' },
  { value: '12+', label: 'Countries' },
  { value: '15+', label: 'People' },
  { value: '98%', label: 'On-time delivery' },
];

const WHY = [
  { title: 'On-time delivery', text: '98% on-time delivery, with the timeline agreed before work starts.', icon: Timer },
  { title: 'A team you can reach', text: '15+ people across engineering, delivery, and client work.', icon: Users },
  { title: 'Shipped work', text: '50+ projects delivered for teams in 12+ countries.', icon: FolderKanban },
  { title: 'After launch', text: 'Support after launch, and an NDA on every project.', icon: ShieldCheck },
];

const STEPS = [
  { number: '01', title: 'Discover & Plan', text: 'Understand goals and define the roadmap.', icon: Search },
  { number: '02', title: 'Design & Prototype', text: 'Create user-centric designs and prototypes.', icon: PenTool },
  { number: '03', title: 'Develop & Test', text: 'Build, test, and keep improving the product.', icon: Code2 },
  { number: '04', title: 'Deploy & Support', text: 'Launch, then stay on for ongoing support.', icon: Rocket },
];

const INDUSTRIES: { name: string; path?: string; icon: LucideIcon; tint: string }[] = [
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

function collectMarks(techStack?: { items: string }[], marks?: string[]) {
  if (marks && marks.length > 0) return marks;
  const blob = (techStack ?? []).map((item) => item.items).join(' ');
  const found = Object.keys(TECH_MARKS).filter((name) => blob.includes(name));
  if (blob.includes('AWS')) found.push('AWS');
  return found.length > 0 ? found.slice(0, 10) : ['React', 'Node.js', 'Python', 'Flutter'];
}

const InquiryForm: React.FC<{ service: string }> = ({ service }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', project: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.project.trim()) {
      setStatus('error');
      setErrorMessage('Name, email, and project details are required.');
      return;
    }
    if (!form.email.includes('@')) {
      setStatus('error');
      setErrorMessage('Enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');
    try {
      await mailService.sendInquiry(form.email, {
        name: form.name,
        phone: form.phone,
        company: form.company,
        project: `${service}: ${form.project}`,
      });
      setStatus('success');
      setForm({ name: '', email: '', phone: '', company: '', project: '' });
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again or email info@cravorasolutions.com.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[20px] bg-white p-5 shadow-xl sm:p-6" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium text-navy">
          Name
          <input name="name" value={form.name} onChange={update} autoComplete="name" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </label>
        <label className="text-sm font-medium text-navy">
          Email
          <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </label>
        <label className="text-sm font-medium text-navy">
          Phone
          <input name="phone" value={form.phone} onChange={update} autoComplete="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </label>
        <label className="text-sm font-medium text-navy">
          Company
          <input name="company" value={form.company} onChange={update} autoComplete="organization" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </label>
      </div>
      <label className="mt-3 block text-sm font-medium text-navy">
        Project Details
        <textarea name="project" value={form.project} onChange={update} rows={4} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
      </label>
      {status === 'error' && (
        <p className="mt-3 flex items-center gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          {errorMessage}
        </p>
      )}
      {status === 'success' && (
        <p className="mt-3 flex items-center gap-2 text-sm text-emerald-700">
          <CheckCircle className="h-4 w-4" />
          Thanks. We&apos;ll reply about your project.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-70"
      >
        {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Get in Touch'}
      </button>
    </form>
  );
};

export const DetailedServiceTemplate: React.FC<DetailedServiceTemplateProps> = ({
  seoTitle,
  seoDescription,
  heroTitle,
  heroSubtitle,
  heroDescription,
  answerSummary,
  canonicalPath,
  buildSectionTitle,
  buildItems,
  secondarySectionTitle,
  secondarySectionContent,
  problemTitle,
  problemContent,
  solutionTitle,
  solutionContent,
  techStack,
  faqs,
  ctaText,
  ctaLink = CALENDLY,
  highlights,
  marks,
  image = '/brand/hero-dashboard.jpg',
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const serviceName = heroSubtitle || heroTitle;
  const ctaLabel = ctaText.replace(/\s*→\s*$/, '');
  const logoMarks = collectMarks(techStack, marks);
  const floating = logoMarks.slice(0, 4);
  const featureLabels = (highlights && highlights.length > 0 ? highlights : buildItems).slice(0, 6);
  const leadItems = buildItems.slice(0, 5);
  const moreItems = buildItems.slice(5);
  const externalCta = ctaLink.startsWith('http');

  const schemas: object[] = [];
  if (heroSubtitle) {
    schemas.push(getServiceSchema(heroSubtitle, seoDescription, canonicalPath || ''));
  }
  if (faqs && faqs.length > 0) {
    schemas.push(getFAQSchema(faqs));
  }
  if (canonicalPath) {
    schemas.push(
      getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/#services' },
        { name: serviceName, url: canonicalPath },
      ])
    );
  }

  const fullCanonicalUrl = canonicalPath ? `https://cravorasolutions.com${canonicalPath}` : undefined;

  return (
    <>
      <SEO title={seoTitle} description={seoDescription} canonical={fullCanonicalUrl} schema={schemas} />

      <section className="relative overflow-hidden bg-[#EEF3FF]">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-100/80 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-100 blur-3xl" />

        {floating.map((name, index) => (
          <div
            key={name}
            className={`absolute z-10 hidden items-center gap-2 rounded-full border border-white bg-white/90 px-3 py-2 text-sm font-semibold text-navy shadow-[0_8px_24px_rgba(15,23,42,0.08)] lg:flex ${FLOAT_POS[index] ?? ''}`}
          >
            <TechIcon name={name} className="h-5 w-5" />
            {name}
          </div>
        ))}

        <div className="relative mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:px-6 lg:pt-20">
          {heroSubtitle && (
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-brand">{heroSubtitle}</p>
          )}
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">{heroTitle}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">{heroDescription}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={ctaLink}
              target={externalCta ? '_blank' : undefined}
              rel={externalCta ? 'noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-600"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/case-studies"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              View Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:hidden">
            {floating.map((name) => (
              <li key={name} className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm">
                <TechIcon name={name} className="h-4 w-4" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        <ul className="relative mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 pb-14 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
          {featureLabels.map((label, index) => {
            const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
            return (
              <li key={label} className="flex flex-col items-center text-center">
                <Icon className="h-8 w-8 text-navy" strokeWidth={1.5} />
                <span className="mt-3 max-w-[10rem] text-sm font-medium leading-snug text-slate-700">{label}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {(problemContent || solutionContent) && (
        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              {problemContent && (
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{problemTitle || 'The challenge'}</h2>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">{problemContent}</div>
                </div>
              )}
              {solutionContent && (
                <div className={problemContent ? 'mt-8' : ''}>
                  <h2 className="text-2xl font-bold tracking-tight text-navy">{solutionTitle || 'How we work'}</h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">{solutionContent}</div>
                </div>
              )}
              <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-brand-50 px-3 py-3 text-center">
                    <dt className="text-xl font-extrabold text-brand">{stat.value}</dt>
                    <dd className="mt-1 text-xs font-medium text-slate-600">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <img
              src="/brand/office-work.jpg"
              alt="Cravora team at work"
              className="aspect-[4/3] w-full rounded-[24px] border border-slate-200 object-cover object-center shadow-[0_16px_40px_rgba(15,23,42,0.08)]"
            />
          </div>
        </section>
      )}

      <section className="bg-gradient-to-r from-navy via-[#312E81] to-brand py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 lg:flex-row lg:px-8">
          <img
            src="/brand/Darshan-profile.jpeg"
            alt="Darshan Patel, Founder"
            className="h-36 w-36 shrink-0 rounded-full border-4 border-white/30 object-cover object-top"
          />
          <div className="flex-1 text-center text-white lg:text-left">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Talk with the team about {serviceName}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Darshan Patel, Founder. Share the product you want to build and we&apos;ll reply with a practical plan.
            </p>
          </div>
          <a
            href={ctaLink}
            target={externalCta ? '_blank' : undefined}
            rel={externalCta ? 'noreferrer' : undefined}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-brand-50"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="bg-[#F8F9FF] py-14 md:py-16" id="deliver">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <img
            src={image}
            alt={`${serviceName} interface`}
            className="aspect-[16/10] w-full rounded-[24px] border border-white object-cover object-top shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
          />
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{buildSectionTitle}</h2>
            <ul className="mt-6 space-y-3">
              {leadItems.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {answerSummary && (
        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">What is {serviceName}?</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{answerSummary}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featureLabels.map((label, index) => {
                const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
                return (
                  <li key={label} className="rounded-[20px] border border-slate-100 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${CARD_TINTS[index % CARD_TINTS.length]}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-navy">{label}</h3>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-[#F8F9FF] py-12">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Technologies we use</h2>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {logoMarks.map((name) => (
              <li key={name} className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white shadow-sm" title={name}>
                <TechIcon name={name} className="h-7 w-7" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(moreItems.length > 0 || (techStack && techStack.length > 0) || secondarySectionContent) && (
        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {moreItems.length > 0 && (
              <>
                <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Also included in {serviceName}</h2>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {moreItems.map((item) => (
                    <li key={item} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                      <CheckCircle2 className="h-5 w-5 text-brand" />
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">{item}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {techStack && techStack.length > 0 && (
              <div className={moreItems.length > 0 ? 'mt-12' : ''}>
                <h2 className="text-2xl font-bold tracking-tight text-navy">Stack by layer</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {techStack.map((tech) => (
                    <li key={tech.category} className="rounded-[20px] border border-slate-200 bg-[#F8F9FF] p-5">
                      <h3 className="text-base font-semibold text-navy">{tech.category}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{tech.items}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {secondarySectionTitle && secondarySectionContent && (
              <div className="mt-12 max-w-3xl">
                <h2 className="text-2xl font-bold tracking-tight text-navy">{secondarySectionTitle}</h2>
                <div className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{secondarySectionContent}</div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="bg-navy py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Why teams work with Cravora</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item) => (
              <li key={item.title} className="rounded-[20px] bg-white/5 p-5 ring-1 ring-white/10">
                <item.icon className="h-5 w-5 text-brand-300" />
                <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Industries we serve</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {INDUSTRIES.map((item) => {
              const body = (
                <>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.tint}`}>
                    <item.icon className="h-4 w-4" />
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

      <section className="bg-[#F8F9FF] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">How we deliver your project</h2>
          <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.number} className="rounded-[20px] border border-slate-200 bg-white p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                  <step.icon className="h-4 w-4" />
                </span>
                <p className="mt-4 text-xs font-bold tracking-wide text-brand">{step.number}</p>
                <h3 className="mt-1 text-base font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {faqs && faqs.length > 0 && (
        <section className="bg-[#FFF6F8] py-14 md:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy">Frequently asked questions</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div key={faq.question} className={`overflow-hidden rounded-2xl bg-white ${open ? 'ring-2 ring-brand' : 'ring-1 ring-rose-100'}`}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : index)}
                    >
                      <span className="text-base font-semibold text-navy">{faq.question}</span>
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${open ? 'bg-brand text-white' : 'bg-rose-50 text-slate-500'}`}>
                        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
                      </span>
                    </button>
                    {open && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#312E81] to-brand py-14 md:py-16">
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-white">
            <img src="/brand/office-work.jpg" alt="Cravora team at work" className="mb-6 aspect-[16/10] w-full rounded-[20px] object-cover" />
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Start your {serviceName} project</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              Tell us what you need. We&apos;ll follow up from info@cravorasolutions.com.
            </p>
          </div>
          <InquiryForm service={serviceName} />
        </div>
      </section>
    </>
  );
};
