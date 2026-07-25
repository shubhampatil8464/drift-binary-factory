import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin, Users, Clock, Star } from 'lucide-react';
import heroImg from '../assets/industrial_crossfit_gym_floor.jpg';

// Smooth anchor scroll that respects reduced-motion preferences.
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

const stats = [
  { icon: Users, value: '500+', label: 'Active members' },
  { icon: Star, value: '4.9', label: 'Member rating' },
  { icon: Clock, value: '24/7', label: 'Open access' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#23272B]"
      aria-label="Hero"
    >
      {/* Full-bleed gym floor photo */}
      <img
        src={heroImg}
        alt="Industrial CrossFit gym floor with barbells and rigs"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Solid cinematic overlay — no gradients, per design DNA */}
      <div className="absolute inset-0 bg-[#17191C]/70" aria-hidden="true" />
      {/* Gritty side shadow for text contrast */}
      <div className="absolute inset-y-0 left-0 w-full max-w-3xl bg-[#17191C]/40" aria-hidden="true" />

      {/* Asymmetric composition: oversized headline top-left */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-6 pb-10 pt-32 sm:px-10 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {/* Eyebrow badge */}
          <div className="mb-6 inline-flex items-center gap-2 border border-[#FEE440]/60 bg-[#23272B]/60 px-4 py-2">
            <MapPin className="h-4 w-4 text-[#FEE440]" aria-hidden="true" />
            <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-[#FEE440]">
              Pune · Est. for the relentless
            </span>
          </div>

          <h1 className="font-['Cormorant_Garamond'] text-5xl font-bold leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Pune&rsquo;s Top-Rated
            <span className="block text-[#FEE440]">CrossFit Box</span>
          </h1>

          <p className="mt-6 max-w-xl font-['DM_Sans'] text-base leading-relaxed text-white/80 sm:text-lg">
            Raw iron, real coaching, zero shortcuts. Train on concrete with a
            community that shows up — your first week is on us.
          </p>

          {/* CTAs — anchor scroll, no network calls */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              onClick={() => scrollToId('free-trial')}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="group inline-flex items-center justify-center gap-3 bg-[#FEE440] px-8 py-4 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.12em] text-[#23272B] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors duration-200 hover:bg-[#ffec6b]"
            >
              Start Your Free Week
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollToId('schedule')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="inline-flex items-center justify-center gap-3 border border-white/40 bg-transparent px-8 py-4 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-[#FEE440] hover:text-[#FEE440]"
            >
              View Schedule
            </motion.button>
          </div>
        </motion.div>

        {/* Live metric tile anchored bottom-right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut', delay: 0.2 }}
          className="mt-14 flex w-full items-end justify-between gap-6"
        >
          {/* Scroll cue (bottom-left, quiet) */}
          <button
            type="button"
            onClick={() => scrollToId('schedule')}
            className="hidden items-center gap-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-white/50 transition-colors duration-200 hover:text-[#FEE440] sm:inline-flex"
            aria-label="Scroll to schedule"
          >
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            Scroll
          </button>

          <div className="ml-auto grid w-full max-w-md grid-cols-3 divide-x divide-white/10 border border-white/10 bg-[#23272B]/80 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:w-auto">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex flex-col items-center gap-1 px-4 py-5 sm:px-7">
                  <Icon className="mb-1 h-4 w-4 text-[#FEE440]" aria-hidden="true" />
                  <span className="font-['Cormorant_Garamond'] text-2xl font-bold leading-none text-white sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="font-['DM_Sans'] text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/60">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Safety-yellow baseline rule — brutalist block edge */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-[#FEE440]" aria-hidden="true" />
    </section>
  );
}
