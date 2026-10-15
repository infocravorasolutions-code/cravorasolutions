import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Loader2,
  Star,
  Handshake,
  Timer,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
  LifeBuoy,
  AppWindow,
  Smartphone,
  Bot,
  Layers,
  Rocket,
  Boxes,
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
import { SEO } from '../components/SEO';
import { BrandMarquee } from '../components/ui/BrandMarquee';
import { TechIcon } from '../components/ui/TechIcon';
import { mailService } from '../services/mailService';

const CALENDLY = 'https://calendly.com/info-cravorasolutions/30min';
const HEX = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';

const STATS = [
  { value: '50+', label: 'Projects delivered', className: 'bg-brand' },
  { value: '12+', label: 'Countries', className: 'bg-sky-500' },
  { value: '15+', label: 'People', className: 'bg-emerald-500' },
  { value: '98%', label: 'On-time delivery', className: 'bg-amber-500' },
];

const PILLARS = [
  { word: 'Innovate.', text: 'We say so when an idea has a flaw, before it costs you time.' },
  { word: 'Integrate.', text: 'Web, mobile, and AI that fit the tools your team already uses.' },
  { word: 'Grow Together.', text: '50+ projects for teams in 12+ countries, with support after launch.' },
];

const VALUES: { title: string; text: string; icon: LucideIcon; tint: string }[] = [
  { title: 'Honesty first', text: "If your idea has a flaw, we'll tell you. We'd rather lose a sale than waste your money.", icon: Handshake, tint: 'bg-violet-100 text-violet-600' },
  { title: 'Delivery matters', text: "98% on-time delivery across 50+ projects. We take commitments seriously.", icon: Timer, tint: 'bg-sky-100 text-sky-600' },
  { title: 'Long-term thinking', text: 'Software that can grow with you. No shortcuts that become expensive later.', icon: RefreshCw, tint: 'bg-emerald-100 text-emerald-600' },
  { title: 'Real communication', text: 'Weekly updates, a shared channel, and a team that actually responds.', icon: MessageSquare, tint: 'bg-amber-100 text-amber-700' },
  { title: 'NDA on every project', text: 'Every project starts with an NDA. Your ideas stay with us.', icon: ShieldCheck, tint: 'bg-rose-100 text-rose-600' },
  { title: 'Support after launch', text: 'We stay on after go-live so the product keeps working.', icon: LifeBuoy, tint: 'bg-indigo-100 text-indigo-600' },
];

const COMPETENCIES: { title: string; text: string; href: string; icon: LucideIcon; tint: string }[] = [
  { title: 'Web applications', text: 'Portals, dashboards, and client-facing products.', href: '/services/web-application-development', icon: AppWindow, tint: 'bg-blue-50 text-blue-600' },
  { title: 'Mobile apps', text: 'iOS and Android, including Flutter and React Native.', href: '/services/mobile-app-development', icon: Smartphone, tint: 'bg-emerald-50 text-emerald-600' },
  { title: 'AI & automation', text: 'Chat, document processing, and workflow automation.', href: '/services/ai-automation-solutions', icon: Bot, tint: 'bg-violet-50 text-violet-600' },
  { title: 'SaaS products', text: 'Multi-tenant products with billing and access control.', href: '/services/saas-development', icon: Layers, tint: 'bg-indigo-50 text-indigo-600' },
  { title: 'MVP builds', text: 'A focused first version you can put in front of users.', href: '/services/mvp-development', icon: Rocket, tint: 'bg-amber-50 text-amber-700' },
  { title: 'Custom software', text: 'Internal systems built around how you operate.', href: '/contact', icon: Boxes, tint: 'bg-slate-100 text-slate-700' },
];

const MARKS = ['React', 'Next.js', 'Node.js', 'Python', 'Django', 'Flutter', 'PostgreSQL', 'Docker', 'TypeScript', 'Laravel'];

const TESTIMONIALS = [
  {
    name: 'Priya M.',
    role: 'Founder, HealthTech startup, Singapore',
    content: "Cravora didn't just build what we asked for — they pushed back when something wouldn't work and suggested better solutions. That's rare.",
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'James T.',
    role: 'CTO, SaaS company, UK',
    content: "We'd been burned by two agencies before. Cravora was different. Honest timelines, weekly updates, no drama.",
    avatar: 'https://images.pexels.com/photos/842980/pexels-photo-842980.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Aarav S.',
    role: 'Co-founder, Fintech startup, India',
    content: 'They built our entire MVP in 7 weeks. We went live, got our first paying customers, and raised funding — all within 4 months.',
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
];

const PEOPLE = [
  { name: 'Darshan Patel', role: 'Founder', image: '/brand/Darshan-profile.jpeg' },
  { name: 'Mohit Rathod', role: 'Co-Founder & CTO', image: '/brand/mohit-profile.jpg' },
  { name: 'Dev Patel', role: 'Co-Founder & Head of Operations', image: '/brand/Dev-profile.jpg' },
  { name: 'Ankit Soni', role: 'Sales Head', image: '/brand/Ankit-profile.jpg' },
];

const FAQS = [
  { question: 'Is Cravora Solutions a product company or a services company?', answer: "We are a services company — we build custom software for clients. We don't sell a product; we build yours." },
  { question: 'How big is your team?', answer: "We're a focused team of 15+ engineers, designers, and project managers. Small enough to care, experienced enough to deliver." },
  { question: 'Do you sign NDAs?', answer: 'Absolutely. Every project starts with an NDA. Your ideas are safe with us.' },
];

const INDUSTRIES: { name: string; path?: string; icon: LucideIcon; fill: string; color: string }[] = [
  { name: 'Real Estate', path: '/industries/real-estate', icon: Building2, fill: '#EDE9FE', color: '#6D28D9' },
  { name: 'Healthcare', path: '/industries/healthcare', icon: Stethoscope, fill: '#FCE7F3', color: '#BE185D' },
  { name: 'Education', path: '/industries/edtech', icon: GraduationCap, fill: '#FEF3C7', color: '#B45309' },
  { name: 'E-Commerce', path: '/industries/ecommerce', icon: ShoppingBag, fill: '#D1FAE5', color: '#047857' },
  { name: 'Travel & Hospitality', icon: Plane, fill: '#E0F2FE', color: '#0369A1' },
  { name: 'Manufacturing', icon: Factory, fill: '#E2E8F0', color: '#334155' },
  { name: 'Logistics & Transport', icon: Truck, fill: '#FFEDD5', color: '#C2410C' },
  { name: 'Food & Beverages', icon: Utensils, fill: '#FEE2E2', color: '#B91C1C' },
  { name: 'Social Media', icon: Share2, fill: '#E0E7FF', color: '#4338CA' },
  { name: 'Professional Services', icon: Briefcase, fill: '#DBEAFE', color: '#1D4ED8' },
];

const RING = INDUSTRIES.map((item, index) => {
  const angle = (index / INDUSTRIES.length) * Math.PI * 2 - Math.PI / 2;
  return { ...item, x: 50 + Math.cos(angle) * 36, y: 50 + Math.sin(angle) * 34 };
});

const InquiryForm: React.FC = () => {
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
        project: `About page: ${form.project}`,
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
      <button type="submit" disabled={status === 'loading'} className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-70">
        {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Get in Touch'}
      </button>
    </form>
  );
};

const HexTile: React.FC<{ item: (typeof RING)[number]; large?: boolean }> = ({ item, large }) => {
  const Icon = item.icon;
  const body = (
    <>
      <span className={`relative block ${large ? 'h-28 w-[104px]' : 'h-[84px] w-[76px]'}`}>
        <span className="absolute inset-0 translate-y-1.5 bg-slate-900/70" style={{ clipPath: HEX }} />
        <span className="absolute inset-0 flex items-center justify-center" style={{ clipPath: HEX, background: item.fill, color: item.color }}>
          <Icon className={large ? 'h-8 w-8' : 'h-6 w-6'} />
        </span>
      </span>
      <span className="mt-2 block max-w-[6.5rem] text-center text-[11px] font-semibold leading-tight text-navy">{item.name}</span>
    </>
  );
  const className = 'flex flex-col items-center';
  return item.path ? (
    <Link to={item.path} className={className}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
};

export const AboutUs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <SEO
        title="About Cravora Solutions — Custom Software Development Team"
        description="Learn who we are, how we work, and why 50+ startups and SMBs across 12 countries trust Cravora Solutions to build their software."
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#312E81] to-brand py-16 text-white md:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)', backgroundSize: '22px 22px' }}
        />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-200">About Us</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            We started Cravora because we kept seeing startups get let down by software agencies.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            Too many promises. Too little delivery. We built a company that treats your product like our own, communicates like a partner, and measures itself on your outcomes.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-brand-50">
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/case-studies" className="inline-flex items-center gap-2 rounded-lg bg-navy/40 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-navy/60">
              View Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
            {STATS.map((stat) => (
              <li key={stat.label} className={`rounded-2xl px-4 py-5 ${stat.className}`}>
                <p className="text-3xl font-extrabold">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-white/90">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BrandMarquee />

      <section className="bg-[#F8F9FF] py-14 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Innovate. Integrate. Grow Together.</h2>
            <ul className="mt-6 space-y-4">
              {PILLARS.map((item) => (
                <li key={item.word}>
                  <p className="text-lg font-bold text-brand">{item.word}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <InquiryForm />
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">A team that builds, not just codes</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>Cravora Solutions is a custom software development company founded to help startups and SMBs build the digital products they actually need — without the agency runaround.</p>
              <p>We&apos;re a team of engineers, designers, and product thinkers who&apos;ve worked across fintech, healthtech, e-commerce, edtech, and real estate. We&apos;ve seen what makes products succeed — and what makes them quietly die after launch.</p>
              <p>We work with clients in 12+ countries. Not because we set out to go global, but because good work travels.</p>
            </div>
          </div>
          <img src="/brand/office-work.jpg" alt="Cravora team at work in the Ahmedabad office" className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-[0_16px_40px_rgba(15,23,42,0.08)]" />
        </div>
      </section>

      <section className="bg-[#F8F9FF] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">What our clients say</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article key={item.name} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                <div className="flex gap-1 text-amber-400" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">“{item.content}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={item.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-navy">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">What we actually believe</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((item) => (
              <li key={item.title} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.tint}`}>
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#F8F9FF] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Our core competencies</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETENCIES.map((item) => (
              <li key={item.title}>
                <Link to={item.href} className="flex h-full flex-col rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-brand-200">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.tint}`}>
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-center text-2xl font-bold text-navy">Technologies we use</h3>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {MARKS.map((name) => (
              <li key={name} title={name} className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white shadow-sm">
                <TechIcon name={name} className="h-7 w-7" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Industries we serve</h2>
          <div className="relative mx-auto mt-8 hidden h-[640px] max-w-5xl lg:block">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              {RING.map((item) => (
                <line key={item.name} x1="50" y1="50" x2={item.x} y2={item.y} stroke="#94a3b8" strokeWidth="0.35" strokeDasharray="1.2 1.1" />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="relative h-36 w-[132px]">
                <span className="absolute inset-0 translate-y-2 bg-brand/80" style={{ clipPath: HEX }} />
                <span className="absolute inset-0 flex items-center justify-center bg-white" style={{ clipPath: HEX }}>
                  <img src="/cravoraLogo.png" alt="Cravora Solutions" className="h-12 w-auto object-contain" />
                </span>
              </div>
            </div>
            {RING.map((item) => (
              <div key={item.name} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${item.x}%`, top: `${item.y}%` }}>
                <HexTile item={item} />
              </div>
            ))}
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:hidden">
            {RING.map((item) => (
              <li key={item.name} className="flex justify-center">
                <HexTile item={item} large />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#F8F9FF] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Meet the people behind Cravora</h2>
            <Link to="/about/team" className="text-sm font-semibold text-brand hover:text-brand-700">View the team</Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <li key={person.name}>
                <Link to="/about/team" className="block overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                  <img src={person.image} alt={person.name} className="aspect-[4/5] w-full object-cover object-top" />
                  <div className="p-4">
                    <h3 className="text-base font-semibold text-navy">{person.name}</h3>
                    <p className="mt-1 text-sm text-brand">{person.role}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#FFF6F8] py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy">Questions about us</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq, index) => {
              const open = openIndex === index;
              return (
                <div key={faq.question} className={`overflow-hidden rounded-2xl bg-white ${open ? 'ring-2 ring-brand' : 'ring-1 ring-rose-100'}`}>
                  <button type="button" className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={open} onClick={() => setOpenIndex(open ? null : index)}>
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

      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#312E81] to-brand py-14 md:py-16">
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-white">
            <img src="/brand/office-work.jpg" alt="Cravora team at work" className="mb-6 aspect-[16/10] w-full rounded-[20px] object-cover" />
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Let&apos;s talk about your project</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              Tell us what you need. We&apos;ll follow up from info@cravorasolutions.com.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
};
