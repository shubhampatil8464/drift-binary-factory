import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Check, Clock, Zap } from 'lucide-react';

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

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_FULL = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
};

const WEEKDAY_CLASSES = [
  { time: '06:00 – 07:00', name: 'CrossFit WOD', coach: 'Arjun Mehta', level: 'All Levels' },
  { time: '07:30 – 08:30', name: 'CrossFit WOD', coach: 'Priya Nair', level: 'All Levels' },
  { time: '12:15 – 13:00', name: 'Express WOD · 45 min', coach: 'Rahul Shinde', level: 'All Levels' },
  { time: '17:30 – 18:30', name: 'CrossFit WOD', coach: 'Arjun Mehta', level: 'All Levels' },
  { time: '18:45 – 19:45', name: 'Strength & Skills', coach: 'Sneha Kulkarni', level: 'Intermediate' },
  { time: '20:00 – 21:30', name: 'Open Gym', coach: 'Floor supervised', level: 'All Levels' },
];

const SATURDAY_CLASSES = [
  { time: '08:00 – 09:15', name: 'Community WOD', coach: 'Full coaching crew', level: 'All Levels' },
  { time: '09:30 – 10:30', name: 'Olympic Lifting', coach: 'Rahul Shinde', level: 'Intermediate' },
  { time: '10:30 – 12:30', name: 'Open Gym', coach: 'Floor supervised', level: 'All Levels' },
];

const SUNDAY_CLASSES = [
  { time: '09:00 – 10:00', name: 'Mobility & Recovery', coach: 'Priya Nair', level: 'All Levels' },
];

const SCHEDULE = {
  Mon: WEEKDAY_CLASSES,
  Tue: WEEKDAY_CLASSES,
  Wed: WEEKDAY_CLASSES,
  Thu: WEEKDAY_CLASSES,
  Fri: WEEKDAY_CLASSES,
  Sat: SATURDAY_CLASSES,
  Sun: SUNDAY_CLASSES,
};

const PLANS = [
  {
    name: 'Monthly Unlimited',
    price: '₹5,500',
    per: '/month',
    blurb: 'Unlimited WODs and open gym. Our most popular plan.',
    features: ['Unlimited classes + open gym', '24/7 access key fob', 'Monthly goal review', 'Pause anytime'],
    featured: true,
    cta: 'Start Free Week',
  },
  {
    name: 'Drop-In',
    price: '₹600',
    per: '/class',
    blurb: 'Passing through Pune? Walk in, work out, done.',
    features: ['Any scheduled class', 'Full equipment access', 'Coach-led session'],
    featured: false,
    cta: 'Book a Drop-In',
  },
  {
    name: '10-Class Pack',
    price: '₹4,800',
    per: '/10 classes',
    blurb: 'Train on your own rhythm. Shareable, valid 3 months.',
    features: ['Any 10 classes', 'Share with a buddy', '3-month validity'],
    featured: false,
    cta: 'Claim Free Trial',
  },
];

function todayKey() {
  // JS getDay(): 0 = Sunday … 6 = Saturday → map to Mon-first DAYS array
  return DAYS[(new Date().getDay() + 6) % 7];
}

export default function ClassScheduleSection() {
  const [day, setDay] = useState(todayKey);
  const classes = useMemo(() => SCHEDULE[day] ?? [], [day]);

  return (
    <section id="schedule" className="relative w-full bg-[#1E2124] py-20 sm:py-28" aria-label="Class schedule and pricing">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        {/* Section header — asymmetric: heading left, blurb right */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="mb-4 inline-flex items-center gap-2 border border-[#FEE440]/60 px-4 py-2">
              <CalendarDays className="h-4 w-4 text-[#FEE440]" aria-hidden="true" />
              <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-[#FEE440]">
                Schedule &amp; Pricing
              </span>
            </div>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Train on your clock.
              <span className="block text-[#FEE440]">Every single day.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
            className="max-w-md font-['DM_Sans'] text-base leading-relaxed text-white/70"
          >
            First class of the day at 6 AM, last at 8 PM — plus 24/7 open-gym
            access for members. Pick a plan below; your first week is free on
            every one of them.
          </motion.p>
        </div>

        {/* Bento grid: large schedule tile + stacked pricing tiles */}
        <div className="grid gap-4 lg:grid-cols-5">
          {/* Weekly schedule tile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="rounded-md border border-white/10 bg-[#23272B] shadow-[0_8px_24px_rgba(0,0,0,0.35)] lg:col-span-3"
          >
            {/* Day tabs */}
            <div className="grid grid-cols-7 divide-x divide-white/10 border-b border-white/10" role="tablist" aria-label="Day of week">
              {DAYS.map((d) => {
                const active = d === day;
                return (
                  <button
                    key={d}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDay(d)}
                    className={`px-1 py-4 font-['DM_Sans'] text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 sm:text-xs ${
                      active
                        ? 'bg-[#FEE440] text-[#23272B]'
                        : 'text-white/60 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>

            {/* Class list */}
            <div className="p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-white">
                  {DAY_FULL[day]}
                </h3>
                <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.14em] text-white/50">
                  {classes.length} {classes.length === 1 ? 'session' : 'sessions'}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={day}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="divide-y divide-white/10"
                >
                  {classes.map((c) => (
                    <li
                      key={`${day}-${c.time}`}
                      className="group flex flex-col gap-2 py-4 transition-colors duration-150 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <span className="inline-flex min-w-[7.5rem] items-center gap-2 font-['DM_Sans'] text-sm font-semibold text-[#FEE440]">
                          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {c.time}
                        </span>
                        <div>
                          <p className="font-['DM_Sans'] text-sm font-semibold text-white transition-colors duration-150 group-hover:text-[#FEE440] sm:text-base">
                            {c.name}
                          </p>
                          <p className="font-['DM_Sans'] text-xs text-white/50">Coach {c.coach}</p>
                        </div>
                      </div>
                      <span
                        className={`self-start border px-3 py-1 font-['DM_Sans'] text-[0.65rem] font-semibold uppercase tracking-[0.14em] sm:self-center ${
                          c.level === 'Intermediate'
                            ? 'border-[#FEE440]/60 text-[#FEE440]'
                            : 'border-white/20 text-white/60'
                        }`}
                      >
                        {c.level}
                      </span>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>

              {day === 'Sun' && (
                <p className="mt-5 border-t border-white/10 pt-4 font-['DM_Sans'] text-xs leading-relaxed text-white/50">
                  Rest day — the box stays open 9–11 AM for members with 24/7 access fobs.
                </p>
              )}
            </div>
          </motion.div>

          {/* Pricing tiles */}
          <div className="grid gap-4 lg:col-span-2">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 * i }}
                whileHover={{ y: -3 }}
                className={`flex flex-col rounded-md border p-6 shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:p-7 ${
                  plan.featured
                    ? 'border-[#FEE440] bg-[#FEE440] text-[#23272B]'
                    : 'border-white/10 bg-[#23272B] text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold leading-tight">
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-1 font-['DM_Sans'] text-xs leading-relaxed ${
                        plan.featured ? 'text-[#23272B]/70' : 'text-white/50'
                      }`}
                    >
                      {plan.blurb}
                    </p>
                  </div>
                  {plan.featured && (
                    <span className="inline-flex shrink-0 items-center gap-1 bg-[#23272B] px-3 py-1 font-['DM_Sans'] text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[#FEE440]">
                      <Zap className="h-3 w-3" aria-hidden="true" />
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-['Cormorant_Garamond'] text-4xl font-bold leading-none sm:text-5xl">
                    {plan.price}
                  </span>
                  <span
                    className={`font-['DM_Sans'] text-sm font-medium ${
                      plan.featured ? 'text-[#23272B]/70' : 'text-white/50'
                    }`}
                  >
                    {plan.per}
                  </span>
                </div>

                <ul className="mt-5 space-y-2">
                  {(plan.features ?? []).map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check
                        className={`h-4 w-4 shrink-0 ${plan.featured ? 'text-[#23272B]' : 'text-[#FEE440]'}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-['DM_Sans'] text-sm ${
                          plan.featured ? 'text-[#23272B]/90' : 'text-white/80'
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  type="button"
                  onClick={() => scrollToId('free-trial')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`mt-6 inline-flex w-full items-center justify-center px-6 py-3 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                    plan.featured
                      ? 'bg-[#23272B] text-[#FEE440] hover:bg-[#17191C]'
                      : 'border border-white/30 text-white hover:border-[#FEE440] hover:text-[#FEE440]'
                  }`}
                >
                  {plan.cta}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footnote strip */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-8 border-t border-white/10 pt-6 text-center font-['DM_Sans'] text-xs uppercase tracking-[0.18em] text-white/40"
        >
          No lock-in contracts · First week free on every plan · Student &amp; defence discounts in-house
        </motion.p>
      </div>
    </section>
  );
}
