import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Dumbbell, Flame, Zap } from 'lucide-react';

const NOISE_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E";

const WEEK_DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

// Indexed by Date.getDay() — 0 = Sunday. Local schedule data (no backend yet).
const WODS = [
  {
    name: 'Open Gym',
    type: 'Recovery · Skill',
    format: '90 min open floor',
    timeCap: 'Self-paced',
    intensity: 1,
    movements: [
      { name: 'Mobility flow + foam roll', reps: '15 min' },
      { name: 'Skill work — kipping, double-unders', reps: '20 min' },
      { name: 'Aerobic flush — rower or bike', reps: '20 min' },
    ],
    tip: 'Coach on the floor 8–10 AM. Move light, mobilise, and set up the week ahead.',
  },
  {
    name: 'DT',
    type: 'Hero WOD · Barbell',
    format: '5 rounds for time',
    timeCap: '15 min cap',
    intensity: 3,
    movements: [
      { name: 'Deadlift @ 70/50 kg', reps: '12' },
      { name: 'Hang power clean', reps: '9' },
      { name: 'Push jerk', reps: '6' },
    ],
    tip: 'Hook grip from round one. Break deadlifts 8/4 early — the cleans are the workout.',
  },
  {
    name: 'Engine Builder',
    type: 'Bodyweight · AMRAP',
    format: 'AMRAP 20',
    timeCap: '20 min',
    intensity: 2,
    movements: [
      { name: 'Pull-ups', reps: '5' },
      { name: 'Push-ups', reps: '10' },
      { name: 'Air squats', reps: '15' },
      { name: 'Run', reps: '200 m' },
    ],
    tip: 'Pace round one at 80%. If you are breaking push-ups by minute ten, you went out too hot.',
  },
  {
    name: 'Heavy Wednesday',
    type: 'Strength · Squat',
    format: '5-5-3-3-1 then metcon',
    timeCap: '25 min lifting',
    intensity: 2,
    movements: [
      { name: 'Back squat — build to a heavy single', reps: '5-5-3-3-1' },
      { name: 'Wall balls @ 9/6 kg', reps: '15 ×3' },
      { name: 'Box jumps @ 24/20 in', reps: '12 ×3' },
    ],
    tip: 'Brace before you un-rack. The metcon is short — go unbroken and keep transitions tight.',
  },
  {
    name: 'Grace',
    type: 'Benchmark · Barbell',
    format: 'For time',
    timeCap: '10 min cap',
    intensity: 3,
    movements: [{ name: 'Clean & jerk @ 60/40 kg', reps: '30' }],
    tip: 'Fast singles beat big sets here. Drop, reset your grip, and go again — no bouncing reps.',
  },
  {
    name: 'Fight Night',
    type: 'EMOM · Engine',
    format: 'EMOM 16',
    timeCap: '16 min',
    intensity: 3,
    movements: [
      { name: 'Assault bike', reps: '12 cal' },
      { name: 'Burpee box jump-overs', reps: '10' },
      { name: 'Kettlebell swings @ 24/16 kg', reps: '15' },
      { name: 'Rest', reps: '1 min' },
    ],
    tip: 'You earn the rest minute by keeping every work set under 45 seconds. Breathe through the bike.',
  },
  {
    name: 'Partner Grinder',
    type: 'Teams of 2 · Chipper',
    format: '30 min, split as needed',
    timeCap: '30 min cap',
    intensity: 2,
    movements: [
      { name: 'Row', reps: '100 cal' },
      { name: 'Kettlebell swings @ 24/16 kg', reps: '80' },
      { name: 'Wall balls @ 9/6 kg', reps: '60' },
      { name: 'Burpees', reps: '40' },
    ],
    tip: 'Bring a partner or we will pair you up. Switch early and often — small sets win chippers.',
  },
];

function scrollToSection(id) {
  return (e) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
}

export default function WODTicker() {
  const todayIdx = new Date().getDay();
  const [selected, setSelected] = useState(todayIdx);
  const reduceMotion = useReducedMotion();

  const wod = WODS[selected] ?? WODS[0];
  const todayWod = WODS[todayIdx] ?? WODS[0];
  const movements = wod.movements ?? [];
  const dateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const tickerItems = [
    `TODAY'S WOD — ${todayWod.name}`,
    'START YOUR FREE WEEK',
    "PUNE'S TOP-RATED CROSSFIT BOX",
    '24/7 ACCESS FOR MEMBERS',
    'DROP-INS WELCOME',
  ];

  return (
    <section id="wod" className="relative">
      {/* Marquee band — safety yellow, square edges, charcoal type */}
      <div className="relative overflow-hidden bg-[#FEE440]">
        <motion.div
          className="flex w-max items-center py-2.5"
          animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 34, ease: 'linear', repeat: Infinity }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {tickerItems.map((item, i) => (
                <span
                  key={i}
                  className="flex items-center whitespace-nowrap font-['DM_Sans'] text-xs font-bold uppercase tracking-[0.2em] text-[#23272B] sm:text-sm"
                >
                  <span className="px-6">{item}</span>
                  <span className="h-2 w-2 bg-[#23272B]" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* WOD board — charcoal concrete block */}
      <div className="relative overflow-hidden bg-[#23272B]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: `url("${NOISE_URI}")` }}
        />
        <motion.div
          className="relative mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* Header row */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#4A4E52] px-3 py-1.5">
                <Flame className="h-3.5 w-3.5 fill-[#FEE440] text-[#FEE440]" />
                <span className="font-['DM_Sans'] text-xs font-bold uppercase tracking-[0.22em] text-[#FEE440]">
                  Daily WOD
                </span>
              </div>
              <h2 className="font-['Cormorant_Garamond'] text-5xl font-bold leading-[1.05] text-white md:text-6xl">
                Today's Workout
              </h2>
              <p className="mt-3 flex items-center gap-2 font-['DM_Sans'] text-sm text-[#9BA0A4]">
                <Calendar className="h-4 w-4 text-[#FEE440]" />
                {dateStr} — Pune
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#free-trial"
                onClick={scrollToSection('free-trial')}
                className="inline-flex items-center gap-2 rounded-md bg-[#FEE440] px-6 py-3 font-['DM_Sans'] text-sm font-bold uppercase tracking-[0.12em] text-[#23272B] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:brightness-105 active:scale-95"
              >
                Start Your Free Week
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#schedule"
                onClick={scrollToSection('schedule')}
                className="inline-flex items-center gap-2 rounded-md border border-[#4A4E52] px-6 py-3 font-['DM_Sans'] text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-[#FEE440] hover:text-[#FEE440]"
              >
                Schedule
              </a>
            </div>
          </div>

          {/* Week strip — pick a day */}
          <div className="mt-10 grid grid-cols-7 gap-1.5 sm:gap-2">
            {WEEK_DAYS.map((day, i) => {
              const isSelected = i === selected;
              const isToday = i === todayIdx;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelected(i)}
                  className={`relative rounded-md border py-2.5 font-['DM_Sans'] text-[10px] font-bold uppercase tracking-[0.18em] transition-all duration-200 sm:text-xs ${
                    isSelected
                      ? 'border-[#FEE440] bg-[#FEE440] text-[#23272B]'
                      : 'border-[#3A3E42] text-[#8E9396] hover:border-[#FEE440]/60 hover:text-white'
                  }`}
                >
                  {day}
                  {isToday && !isSelected && (
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 bg-[#FEE440]" />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex justify-end">
            <span className="flex items-center gap-1.5 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.18em] text-[#8E9396]">
              <span className="h-1.5 w-1.5 bg-[#FEE440]" />
              Today
            </span>
          </div>

          {/* WOD panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="mt-6 grid gap-6 lg:grid-cols-5"
            >
              {/* Left — identity + coach's tip */}
              <div className="flex flex-col lg:col-span-2">
                <span className="font-['DM_Sans'] text-xs font-bold uppercase tracking-[0.22em] text-[#FEE440]">
                  {WEEK_DAYS[selected]} — {wod.type}
                </span>
                <h3 className="mt-2 font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white md:text-5xl">
                  {wod.name}
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-2 rounded-md border border-[#4A4E52] px-3 py-1.5 font-['DM_Sans'] text-sm text-[#C9CCCE]">
                    <Zap className="h-3.5 w-3.5 text-[#FEE440]" />
                    {wod.format}
                  </span>
                  <span className="flex items-center gap-2 rounded-md border border-[#4A4E52] px-3 py-1.5 font-['DM_Sans'] text-sm text-[#C9CCCE]">
                    <Clock className="h-3.5 w-3.5 text-[#FEE440]" />
                    {wod.timeCap}
                  </span>
                  <span className="flex items-center gap-1 rounded-md border border-[#4A4E52] px-3 py-1.5">
                    {[1, 2, 3].map((n) => (
                      <Flame
                        key={n}
                        className={`h-3.5 w-3.5 ${
                          n <= (wod.intensity ?? 0)
                            ? 'fill-[#FEE440] text-[#FEE440]'
                            : 'text-[#4A4E52]'
                        }`}
                      />
                    ))}
                  </span>
                </div>
                <div className="mt-6 border-l-4 border-[#FEE440] rounded-md bg-[#2B2F33] p-5">
                  <p className="font-['DM_Sans'] text-xs font-bold uppercase tracking-[0.2em] text-[#FEE440]">
                    Coach's tip
                  </p>
                  <p className="mt-2 font-['DM_Sans'] text-sm leading-relaxed text-[#C9CCCE]">
                    {wod.tip}
                  </p>
                </div>
              </div>

              {/* Right — movement list */}
              <div className="rounded-md border border-[#3A3E42] bg-[#1B1E21] shadow-[0_8px_24px_rgba(0,0,0,0.2)] lg:col-span-3">
                <div className="flex items-center justify-between border-b border-[#3A3E42] px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <Dumbbell className="h-5 w-5 text-[#FEE440]" />
                    <span className="font-['DM_Sans'] text-sm font-bold uppercase tracking-[0.2em] text-white">
                      The Work
                    </span>
                  </div>
                  <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.18em] text-[#8E9396]">
                    {movements.length} {movements.length === 1 ? 'movement' : 'movements'}
                  </span>
                </div>
                <ul className="divide-y divide-[#2C3033]">
                  {movements.map((m, idx) => (
                    <li
                      key={idx}
                      className="group flex items-center gap-5 px-6 py-4 transition-colors duration-200 hover:bg-[#22262A]"
                    >
                      <span className="w-8 font-['Cormorant_Garamond'] text-2xl font-bold text-[#4A4E52] transition-colors duration-200 group-hover:text-[#FEE440]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 font-['DM_Sans'] text-base font-medium text-[#E4E6E8]">
                        {m.name}
                      </span>
                      <span className="whitespace-nowrap font-['DM_Sans'] text-lg font-bold text-[#FEE440]">
                        {m.reps}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
