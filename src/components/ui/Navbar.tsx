import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Landmark, Stethoscope, ShoppingBag, GraduationCap, Building2 } from 'lucide-react';
import { SERVICE_MENU, ServicesMenu } from './ServicesMenu';

const INDUSTRIES = [
  { name: 'Fintech', path: '/industries/fintech', icon: Landmark },
  { name: 'Healthcare', path: '/industries/healthcare', icon: Stethoscope },
  { name: 'E-commerce', path: '/industries/ecommerce', icon: ShoppingBag },
  { name: 'EdTech', path: '/industries/edtech', icon: GraduationCap },
  { name: 'Real estate', path: '/industries/real-estate', icon: Building2 },
];

const LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Case Studies', path: '/case-studies' },
  { name: 'About', path: '/about' },
  { name: 'Resources', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const servicesOpen = pinned || hovering;

  useEffect(() => {
    setOpen(false);
    setMobileGroup(null);
    setPinned(false);
    setHovering(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!pinned) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPinned(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setPinned(false);
        setHovering(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [pinned]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Cravora Solutions">
          <img src="/cravoraLogo.png" alt="Cravora Solutions" className="h-10 w-auto object-contain" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-navy">Home</Link>

          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1 py-6 text-sm font-medium hover:text-navy ${servicesOpen ? 'text-navy' : 'text-slate-600'}`}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setPinned((value) => !value)}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && (
              <div id="services-menu" className="fixed left-1/2 top-[64px] z-40 w-[min(1120px,calc(100vw-1.5rem))] -translate-x-1/2">
                <div className="h-3" aria-hidden />
                <ServicesMenu />
              </div>
            )}
          </div>

          <div className="group relative">
            <button type="button" className="flex items-center gap-1 py-6 text-sm font-medium text-slate-600 hover:text-navy">
              Industries
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full w-56 -translate-y-1 pt-1 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_12px_40px_rgba(15,23,42,0.08)]">
                {INDUSTRIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.path} to={item.path} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand">
                      <Icon className="h-4 w-4 text-brand" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {LINKS.slice(1).map((item) => (
            <Link key={item.path} to={item.path} className="text-sm font-medium text-slate-600 hover:text-navy">
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/contact" className="inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600">
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-navy lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <Link to="/" className="block rounded-xl px-3 py-3 text-base font-medium text-navy" onClick={() => setOpen(false)}>Home</Link>

          <button type="button" className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-navy" onClick={() => setMobileGroup((value) => (value === 'services' ? null : 'services'))}>
            Services
            <ChevronDown className={`h-4 w-4 transition ${mobileGroup === 'services' ? 'rotate-180' : ''}`} />
          </button>
          {mobileGroup === 'services' && (
            <div className="mb-2 space-y-2 pl-2">
              {SERVICE_MENU.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.name}>
                    <Link to={service.href} className="flex items-center gap-2.5 rounded-xl px-2 py-2 text-sm font-medium text-navy" onClick={() => setOpen(false)}>
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${service.tile}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      {service.name}
                    </Link>
                    <div className="ml-11 border-l border-slate-200 pl-3">
                      {service.items.map((item) => (
                        <Link key={item.name} to={item.href} className="block py-1.5 text-sm text-slate-600" onClick={() => setOpen(false)}>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <button type="button" className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-navy" onClick={() => setMobileGroup((value) => (value === 'industries' ? null : 'industries'))}>
            Industries
            <ChevronDown className={`h-4 w-4 transition ${mobileGroup === 'industries' ? 'rotate-180' : ''}`} />
          </button>
          {mobileGroup === 'industries' && (
            <div className="mb-2 ml-3 border-l border-slate-200 pl-3">
              {INDUSTRIES.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.path} to={item.path} className="flex items-center gap-2 py-2 text-sm text-slate-600" onClick={() => setOpen(false)}>
                    <Icon className="h-4 w-4 text-brand" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          )}

          {LINKS.slice(1).map((item) => (
            <Link key={item.path} to={item.path} className="block rounded-xl px-3 py-3 text-base font-medium text-navy" onClick={() => setOpen(false)}>
              {item.name}
            </Link>
          ))}

          <Link to="/contact" className="mt-3 block rounded-full bg-brand py-3 text-center text-sm font-semibold text-white" onClick={() => setOpen(false)}>
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
};
