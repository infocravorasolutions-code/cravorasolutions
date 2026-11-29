import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Bot, Code2, Layers3, Smartphone, Sparkles } from 'lucide-react';

const NETWORK_NODES = Array.from({ length: 34 }, (_, index) => ({
  x: 12 + ((index * 37) % 76),
  y: 10 + ((index * 53) % 80),
  r: index % 5 === 0 ? 2.2 : 1.2,
}));

const BUILD_ITEMS = [
  { icon: Code2, label: 'Web platforms' },
  { icon: Smartphone, label: 'Mobile applications' },
  { icon: Layers3, label: 'SaaS products' },
  { icon: Bot, label: 'AI solutions' },
];

export const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#07143D] pt-[72px] text-white lg:min-h-[740px]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(rgba(119,158,255,.65) .75px, transparent .75px)', backgroundSize: '22px 22px' }} />
        <div className="absolute -left-48 bottom-[-18rem] h-[38rem] w-[38rem] rounded-full bg-blue-700/30 blur-[110px]" />
        <div className="absolute right-[-10rem] top-[-12rem] h-[36rem] w-[36rem] rounded-full bg-indigo-500/20 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#102b78]/50 to-transparent" />
      </div>

      <div className="mx-auto grid min-h-[608px] max-w-7xl items-center gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-4 lg:px-10 lg:py-24">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[0.08] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.18em] text-blue-100 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" /> Digital product engineering
          </div>
          <h1 className="mt-7 max-w-2xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-.055em] text-white sm:text-6xl lg:text-[4.35rem]">
            Turning business ideas into
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">powerful digital products.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/75 sm:text-lg">
            We design, engineer, and scale web platforms, mobile applications, SaaS products, and AI-powered solutions that help businesses move forward.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#345BEA] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(37,84,235,.32)] transition hover:-translate-y-0.5 hover:bg-[#456BFF]">
              Start a project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/case-studies" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10">
              Explore our work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 border-t border-white/15 pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-blue-200/55">From strategy to software</p>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
              {BUILD_ITEMS.map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-2.5 text-xs font-medium text-blue-50/85 sm:text-sm"><Icon className="h-4 w-4 shrink-0 text-cyan-300" />{label}</div>)}
            </div>
          </div>
        </motion.div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .1 }} className="relative mx-auto flex aspect-square w-full max-w-[510px] items-center justify-center">
          <div className="absolute inset-[8%] rounded-full border border-cyan-300/10" />
          <div className="absolute inset-[17%] rounded-full border border-blue-300/15" />
          <div className="absolute inset-[26%] rounded-full border border-cyan-200/20" />
          <div className="absolute inset-[8%] rounded-full" style={{ background: 'radial-gradient(circle at 50% 48%, rgba(21,110,255,.18), rgba(8,29,86,.06) 52%, transparent 72%)', boxShadow: '0 0 90px rgba(25,115,255,.18)' }} />
          <svg viewBox="0 0 500 500" className="relative z-10 h-full w-full overflow-visible" role="img" aria-label="Abstract connected digital network globe">
            <defs>
              <radialGradient id="cravoraOrb" cx="42%" cy="35%"><stop offset="0%" stopColor="#1D8CFF" stopOpacity=".22" /><stop offset="72%" stopColor="#0A2A70" stopOpacity=".08" /><stop offset="100%" stopColor="#07143D" stopOpacity="0" /></radialGradient>
              <linearGradient id="cravoraLine" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#48E5FF" stopOpacity=".9" /><stop offset="1" stopColor="#667BFF" stopOpacity=".15" /></linearGradient>
            </defs>
            <circle cx="250" cy="250" r="190" fill="url(#cravoraOrb)" stroke="#45DDF8" strokeOpacity=".45" strokeWidth="1.2" />
            <ellipse cx="250" cy="250" rx="190" ry="74" fill="none" stroke="#4CDCF8" strokeOpacity=".35" />
            <ellipse cx="250" cy="250" rx="190" ry="128" fill="none" stroke="#4CDCF8" strokeOpacity=".24" transform="rotate(-48 250 250)" />
            <ellipse cx="250" cy="250" rx="190" ry="128" fill="none" stroke="#4CDCF8" strokeOpacity=".24" transform="rotate(48 250 250)" />
            <ellipse cx="250" cy="250" rx="76" ry="190" fill="none" stroke="#4CDCF8" strokeOpacity=".24" />
            <path d="M60 250H440M90 175Q250 225 410 175M90 325Q250 275 410 325M130 110Q250 250 370 390M370 110Q250 250 130 390" fill="none" stroke="url(#cravoraLine)" strokeOpacity=".35" strokeWidth="1" />
            {NETWORK_NODES.map((node, i) => <circle key={i} cx={node.x * 5} cy={node.y * 5} r={node.r} fill={i % 3 === 0 ? '#A5F3FC' : '#4C9DFF'} opacity={i % 4 === 0 ? .95 : .55} />)}
            <circle cx="250" cy="250" r="5" fill="#A5F3FC" /><circle cx="250" cy="250" r="17" fill="none" stroke="#67E8F9" strokeOpacity=".6" />
          </svg>
          <div className="absolute bottom-[14%] left-[3%] rounded-xl border border-white/15 bg-[#0B2056]/85 px-4 py-3 shadow-xl backdrop-blur-md">
            <p className="text-[9px] uppercase tracking-[.18em] text-blue-200/60">Connected thinking</p><p className="mt-1 text-xs font-semibold text-white">Ideas into impact</p>
          </div>
          <div className="absolute right-[2%] top-[18%] rounded-xl border border-cyan-200/20 bg-[#0B2056]/80 px-4 py-3 shadow-xl backdrop-blur-md">
            <span className="flex items-center gap-2 text-xs font-semibold text-cyan-100"><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" /> Engineering the future</span>
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-200/30 to-transparent" />
    </section>
  );
};
