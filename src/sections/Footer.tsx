import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const columns = {
  Services: [
    { name: 'Web Development', path: '/services/web-application-development' },
    { name: 'Mobile App Development', path: '/services/mobile-app-development' },
    { name: 'SaaS Development', path: '/services/saas-development' },
    { name: 'AI / ML', path: '/services/ai-automation-solutions' },
    { name: 'MVP Development', path: '/services/mvp-development' },
  ],
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Careers', path: '/careers' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ],
  Industries: [
    { name: 'Fintech', path: '/industries/fintech' },
    { name: 'Healthcare', path: '/industries/healthcare' },
    { name: 'Education', path: '/industries/edtech' },
    { name: 'E-Commerce', path: '/industries/ecommerce' },
    { name: 'Real Estate', path: '/industries/real-estate' },
  ],
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-6 lg:px-8">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex">
            <img src="/cravoraLogo.png" alt="Cravora Solutions" className="h-12 w-auto bg-white rounded-xl px-2 py-1 object-contain" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
            We build custom web apps, mobile apps, SaaS products, and AI tools for startups and growing businesses.
          </p>
          <a
            href="https://www.linkedin.com/company/109135330/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {Object.entries(columns).map(([title, links]) => (
          <div key={title}>
            <h2 className="text-sm font-semibold">{title}</h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-slate-300 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-sm font-semibold">Get In Touch</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>First Floor 108 HimShila residence, Ahmedabad, Gujarat 382418</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href="mailto:info@cravorasolutions.com" className="hover:text-white">info@cravorasolutions.com</a>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href="https://wa.me/918200347067" className="hover:text-white">+91 82003 47067</a>
            </li>
          </ul>
          <Link to="/contact" className="mt-5 inline-flex rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">
            Get a Quote
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-slate-400 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Cravora Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
