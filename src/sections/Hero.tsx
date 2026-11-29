import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Braces, Check, Code2, Layers3, Smartphone, Sparkles } from 'lucide-react';

const SERVICES = [
  { icon: Code2, label: 'Web platforms' },
  { icon: Smartphone, label: 'Mobile apps' },
  { icon: Layers3, label: 'SaaS products' },
  { icon: Bot, label: 'AI & automation' },
];

const STACK = ['React', 'Node.js', 'TypeScript', 'React Native'];

export const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#F7F8FC]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-indigo-100/70 blur-3xl" />
        <div className="absolute -bottom-48 left-[-8rem] h-[30rem] w-[30rem] rounded-full bg-sky-100/60 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.24]" style={{ backgroundImage: 'radial-gradient(#94A3B8 0.7px, transparent 0.7px)', backgroundSize: '22px 22px' }} />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 md:pb-20 md:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-8 lg:pt-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/85 px-3.5 py-2 text-xs font-semibold tracking-wide text-indigo-700 shadow-sm sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600" />
            </span>
            YOUR PARTNER IN DIGITAL PRODUCT ENGINEERING
          </div>

          <h1 className="mt-7 max-w-3xl text-[2.7rem] font-extrabold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-[4.15rem]">
            Turn ambitious ideas into
            <span className="relative mt-1 block text-indigo-600">
              digital products
              <span className="absolute -bottom-1 left-0 -z-10 h-3 w-[78%] rounded-full bg-indigo-100/90 sm:h-4" />
            </span>
            that move business forward.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            We design, build, and evolve web applications, mobile experiences, SaaS platforms, and intelligent software around the way your business works.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.22)] transition hover:-translate-y-0.5 hover:bg-indigo-700">
              Discuss your project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/portfolio" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-white">
              Explore our work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">What we build</p>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
              {SERVICES.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/80">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[590px] lg:ml-auto"
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-indigo-200/70 via-white/20 to-sky-200/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-800/10 bg-[#101827] p-3 shadow-[0_32px_90px_rgba(15,23,42,0.22)] sm:p-4">
            <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3 pt-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-medium text-slate-400">
                <Braces className="h-3 w-3 text-indigo-300" />
                product.workspace
              </div>
              <span className="w-10" />
            </div>

            <div className="grid gap-3 p-2 sm:grid-cols-[1fr_0.8fr] sm:p-3">
              <div className="rounded-2xl border border-white/10 bg-[#182437] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">Product overview</p>
                    <p className="mt-2 text-lg font-semibold text-white">Build with clarity.</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                    <Sparkles className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-7 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400"><span>Discovery</span><span className="text-emerald-300">Complete</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-full rounded-full bg-emerald-400" /></div>
                  <div className="flex items-center justify-between text-xs text-slate-400"><span>Design system</span><span className="text-indigo-300">In progress</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[72%] rounded-full bg-indigo-400" /></div>
                  <div className="flex items-center justify-between text-xs text-slate-400"><span>Development</span><span className="text-slate-300">Next up</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[28%] rounded-full bg-sky-400" /></div>
                </div>
                <div className="mt-7 rounded-xl border border-white/10 bg-[#111C2B] p-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Our approach</p>
                  <div className="mt-2 flex items-center gap-2 text-xs font-medium text-slate-200"><Check className="h-3.5 w-3.5 text-emerald-300" /> Thoughtful engineering, measurable progress</div>
                </div>
              </div>

              <div className="grid grid-rows-[1fr_auto] gap-3">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500 to-violet-700 p-4 sm:p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-100/75">One connected team</p>
                  <div className="mt-7 flex h-24 items-center justify-center">
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-[1.6rem] border border-white/25 bg-white/10 shadow-inner">
                      <Layers3 className="h-9 w-9 text-white" />
                      <span className="absolute -right-5 top-0 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#182437] text-indigo-200"><Code2 className="h-4 w-4" /></span>
                      <span className="absolute -bottom-3 -left-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#182437] text-indigo-200"><Bot className="h-4 w-4" /></span>
                    </div>
                  </div>
                  <p className="mt-5 text-sm font-semibold text-white">From first sketch to launch</p>
                  <p className="mt-1 text-xs leading-5 text-indigo-100/75">Strategy, design, engineering, and support.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#182437] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Technology toolkit</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {STACK.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-300">{item}</span>)}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-3 pb-1 pt-3 text-[10px] text-slate-500">
              <span>Designed for real-world workflows</span>
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Built to scale</span>
            </div>
          </div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-5 top-[22%] hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 shadow-[0_14px_35px_rgba(15,23,42,0.12)] sm:flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Code2 className="h-4 w-4" /></span>
            Built around your goals
          </motion.div>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -bottom-5 right-5 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 shadow-[0_14px_35px_rgba(15,23,42,0.12)] sm:flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Check className="h-4 w-4" /></span>
            Clear, collaborative delivery
          </motion.div>
        </motion.div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 pb-7 text-xs font-medium text-slate-400 sm:pb-9">
        <ArrowDown className="h-3.5 w-3.5" />
        <span>Explore what we can build together</span>
      </div>
    </section>
  );
};
