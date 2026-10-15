import React, { useState } from 'react';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { mailService } from '../services/mailService';

const BENEFITS = ['Quick Response', 'Free Consultation', 'Tailored Solutions'];

export const CTA: React.FC = () => {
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
        project: form.project,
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
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#312E81] to-brand py-14 md:py-16" id="contact">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="text-white">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Have an Idea? Let&apos;s Build It!</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            Get a free consultation and turn your idea into a powerful digital solution.
          </p>
          <p className="mt-6 text-lg font-semibold">Let&apos;s Build Something Great Together</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {BENEFITS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[20px] bg-white p-5 shadow-xl sm:p-6" noValidate>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium text-navy">
              Name
              <input name="name" value={form.name} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
            </label>
            <label className="text-sm font-medium text-navy">
              Email
              <input name="email" type="email" value={form.email} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
            </label>
            <label className="text-sm font-medium text-navy">
              Phone
              <input name="phone" value={form.phone} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
            </label>
            <label className="text-sm font-medium text-navy">
              Company
              <input name="company" value={form.company} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand" />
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
      </div>
    </section>
  );
};
