import { motion } from 'framer-motion';
import { ArrowRight, Check, Medal } from 'lucide-react';

import coachHeadImg from '../assets/gym_coach_portrait.jpg';
import coachKettlebellImg from '../assets/kettlebell_workout_gym.jpg';
import coachBarbellImg from '../assets/gym_barbell_rack_concrete.jpg';
import coachClassImg from '../assets/crossfit_training_class.jpg';

const featuredCoach = {
  name: 'Arjun Deshmukh',
  role: 'Head Coach & Founder',
  years: '11 yrs on the floor',
  quote: 'You don’t have to be fit to start. You start to be fit.',
  certs: ['CF-L3', 'CPR + First Aid'],
  specialties: ['Competition Prep', 'Strength Cycles'],
  image: coachHeadImg,
};

const coaches = [
  {
    name: 'Priya Nair',
    role: 'Strength & Conditioning',
    years: '8 yrs',
    certs: ['CF-L2'],
    specialties: ['Barbell Club', 'Engine Building'],
    image: coachKettlebellImg,
  },
  {
    name: 'Rohan Kulkarni',
    role: 'Olympic Weightlifting',
    years: '7 yrs',
    certs: ['CF-L2', 'NIS Certified'],
    specialties: ['Snatch', 'Clean & Jerk'],
    image: coachBarbellImg,
  },
  {
    name: 'Sneha Patil',
    role: 'Gymnastics & Mobility',
    years: '6 yrs',
    certs: ['CF-L1'],
    specialties: ['Skills Work', 'Mobility'],
    image: coachClassImg,
  },
];

const standards = [
  'CrossFit Level 1 minimum — no exceptions',
  'CPR & first-aid recertified every year',
  '500+ coaching hours logged annually',
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
  }),
};

function CertChip({ label }) {
  return (
    <span className="rounded-sm border border-[#FEE440]/40 bg-[#FEE440]/10 px-2 py-0.5 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.14em] text-[#FEE440]">
      {label}
    </span>
  );
}

function TagChip({ label }) {
  return (
    <span className="rounded-sm border border-[#4A4E52] px-2 py-0.5 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.14em] text-[#A6AAAD]">
      {label}
    </span>
  );
}

function CoachCard({ coach, index }) {
  return (
    <motion.article
      custom={index + 1}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      className="group flex flex-col overflow-hidden rounded-md border border-[#3A3E42] bg-[#1D2023] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-[#FEE440]/70"
    >
      <div className="relative h-52 shrink-0 overflow-hidden">
        <img
          src={coach.image}
          alt={`${coach.name} — ${coach.role}`}
          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.18em] text-[#FEE440]">
          {coach.role}
        </p>
        <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold leading-tight text-white">
          {coach.name}
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
          {(coach.certs ?? []).map((c) => (
            <CertChip key={c} label={c} />
          ))}
          {(coach.specialties ?? []).map((s) => (
            <TagChip key={s} label={s} />
          ))}
          <span className="ml-auto font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E7276]">
            {coach.years}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function CoachProfilesSection() {
  return (
    <section id="coaches" className="relative border-t border-[#3A3E42] bg-[#23272B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.24em] text-[#FEE440]">
              <span className="h-px w-8 bg-[#FEE440]" />
              Coaches
            </p>
            <h2 className="font-['Cormorant_Garamond'] text-5xl font-bold leading-[1.05] text-white md:text-6xl">
              Coached, not just trained.
            </h2>
          </div>
          <p className="max-w-md font-['DM_Sans'] text-sm leading-relaxed text-[#A6AAAD]">
            Every class at the box is led by a certified coach — never an open floor with a
            playlist. Meet the people who will learn your name, your numbers, and your next PR.
          </p>
        </motion.div>

        {/* Bento grid: featured coach (2x2) + 3 coaches + certification tile */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Featured head coach — large tile */}
          <motion.article
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="group relative min-h-[480px] overflow-hidden rounded-md border border-[#3A3E42] bg-[#1D2023] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-[#FEE440]/70 md:col-span-2 lg:row-span-2 lg:min-h-0"
          >
            <img
              src={featuredCoach.image}
              alt={`${featuredCoach.name} — ${featuredCoach.role}`}
              className="absolute inset-0 h-full w-full object-cover object-[50%_15%] transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 border-t border-[#3A3E42] bg-[#17191C]/95 p-6 md:p-8">
              <p className="font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.18em] text-[#FEE440]">
                {featuredCoach.role}
              </p>
              <h3 className="mt-1 font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white">
                {featuredCoach.name}
              </h3>
              <p className="mt-3 max-w-md font-['Cormorant_Garamond'] text-lg font-semibold leading-snug text-[#C9CCCE]">
                “{featuredCoach.quote}”
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {featuredCoach.certs.map((c) => (
                  <CertChip key={c} label={c} />
                ))}
                {featuredCoach.specialties.map((s) => (
                  <TagChip key={s} label={s} />
                ))}
                <span className="ml-auto font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E7276]">
                  {featuredCoach.years}
                </span>
              </div>
            </div>
          </motion.article>

          {(coaches ?? []).map((coach, i) => (
            <CoachCard key={coach.name} coach={coach} index={i} />
          ))}

          {/* Certification standards tile — safety yellow */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="flex flex-col justify-between gap-5 rounded-md bg-[#FEE440] p-6 text-[#23272B] shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
          >
            <Medal size={28} strokeWidth={2.2} />
            <div>
              <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold leading-tight">
                Certified. Every single one.
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {standards.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2 font-['DM_Sans'] text-[13px] font-medium leading-snug"
                  >
                    <Check size={15} strokeWidth={2.6} className="mt-0.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-[#23272B]/20 pt-4 font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.2em]">
              30+ combined years coaching
            </p>
          </motion.div>
        </div>

        {/* CTA band tile */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-4 flex flex-col gap-6 rounded-md border border-[#3A3E42] bg-[#1A1D20] p-8 md:flex-row md:items-center md:justify-between md:p-10"
        >
          <div>
            <h3 className="font-['Cormorant_Garamond'] text-3xl font-bold leading-tight text-white md:text-4xl">
              Your first week is on us.
            </h3>
            <p className="mt-2 max-w-lg font-['DM_Sans'] text-sm leading-relaxed text-[#A6AAAD]">
              Drop into any class — a coach will scale every movement to your level, from your
              first air squat to your first pull-up.
            </p>
          </div>
          <motion.a
            href="#free-trial"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-md bg-[#FEE440] px-8 py-3 font-['DM_Sans'] text-sm font-medium uppercase tracking-[0.12em] text-[#23272B] transition-all duration-300 hover:brightness-105 md:self-auto"
          >
            Start Your Free Week
            <ArrowRight size={16} strokeWidth={2.4} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
