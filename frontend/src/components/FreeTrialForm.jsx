import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, CheckCircle2 } from 'lucide-react';
import trialImg from '../assets/crossfit_training_class.jpg';

const PERKS = [
  '7 days of unlimited classes',
  'Coach-led onboarding session',
  '24/7 open gym access',
  'No card required — ever',
];

const LEVELS = ['New to CrossFit', 'Some experience (6–12 months)', 'Intermediate (1–3 years)', 'Advanced / Competitor'];

const initialForm = { name: '', email: '', phone: '', level: LEVELS[0] };

export default function FreeTrialForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) next.phone = 'That phone number looks too short.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const inputCls = (hasError) =>
    `w-full rounded-md border bg-white px-4 py-3 font-['DM_Sans'] text-sm text-[#23272B] placeholder:text-[#8E8E8E] outline-none transition-all duration-200 focus:border-[#FEE440] focus:ring-2 focus:ring-[#FEE440]/60 ${
      hasError ? 'border-red-500' : 'border-[#D0D1D2]'
    }`;

  return (
    <section id="free-trial" className="relative bg-[#1B1E21] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left — pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-[#FEE440]">
              Free week — no commitment
            </p>
            <h2 className="mt-4 font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-[#F4F4F4] sm:text-5xl">
              Start Your Free Trial
            </h2>
            <p className="mt-4 max-w-md font-['DM_Sans'] text-base leading-relaxed text-[#A7ABAE]">
              One week inside Pune&apos;s top-rated CrossFit box. Real coaching, real chalk,
              real community — on us.
            </p>
            <ul className="mt-8 space-y-3">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3 font-['DM_Sans'] text-sm text-[#E6E7E8]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FEE440]">
                    <Check className="h-4 w-4 text-[#23272B]" strokeWidth={3} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
            <div className="mt-10 overflow-hidden rounded-md shadow-[8px_8px_0_0_rgba(0,0,0,0.45)]">
              <img
                src={trialImg}
                alt="Athletes mid-class at the box"
                className="h-44 w-full object-cover grayscale-[35%] transition-all duration-300 hover:grayscale-0"
              />
            </div>
          </motion.div>

          {/* Right — form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="lg:col-span-7"
          >
            <div className="rounded-md bg-[#F4F4F4] p-8 shadow-[10px_10px_0_0_rgba(0,0,0,0.45)] sm:p-10 lg:mt-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                  >
                    <CheckCircle2 className="h-16 w-16 text-[#23272B]" strokeWidth={1.5} />
                    <span className="mt-2 h-1.5 w-16 bg-[#FEE440]" />
                    <h3 className="mt-6 font-['Cormorant_Garamond'] text-3xl font-bold text-[#23272B]">
                      You&apos;re in, {form.name.trim().split(' ')[0]}.
                    </h3>
                    <p className="mt-3 max-w-sm font-['DM_Sans'] text-sm leading-relaxed text-[#5C5E62]">
                      Your free week is locked in. Show up 15 minutes early for your first
                      class — bring shoes, water, and a willingness to suffer a little.
                    </p>
                    <button
                      type="button"
                      onClick={() => { setForm(initialForm); setSubmitted(false); }}
                      className="mt-8 rounded-md border border-[#23272B] px-8 py-3 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.08em] text-[#23272B] transition-all duration-300 hover:bg-[#23272B]/10 active:scale-95"
                    >
                      Register someone else
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <h3 className="font-['Cormorant_Garamond'] text-3xl font-bold text-[#23272B]">
                      Claim your week
                    </h3>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ft-name" className="mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#4A4E52]">
                          Full name
                        </label>
                        <input id="ft-name" type="text" value={form.name} onChange={set('name')} placeholder="Aarav Patil" className={inputCls(errors.name)} />
                        {errors.name && <p className="mt-1.5 font-['DM_Sans'] text-xs text-red-600">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="ft-email" className="mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#4A4E52]">
                          Email
                        </label>
                        <input id="ft-email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputCls(errors.email)} />
                        {errors.email && <p className="mt-1.5 font-['DM_Sans'] text-xs text-red-600">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ft-phone" className="mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#4A4E52]">
                          Phone <span className="normal-case text-[#8E8E8E]">(optional)</span>
                        </label>
                        <input id="ft-phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98220 00000" className={inputCls(errors.phone)} />
                        {errors.phone && <p className="mt-1.5 font-['DM_Sans'] text-xs text-red-600">{errors.phone}</p>}
                      </div>
                      <div>
                        <label htmlFor="ft-level" className="mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#4A4E52]">
                          Experience level
                        </label>
                        <select id="ft-level" value={form.level} onChange={set('level')} className={inputCls(false)}>
                          {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="flex w-full items-center justify-center gap-2 rounded-md bg-[#FEE440] px-8 py-3.5 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.08em] text-[#23272B] shadow-[4px_4px_0_0_rgba(0,0,0,0.55)] transition-all duration-300 hover:brightness-105"
                    >
                      Start Your Free Trial
                      <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                    </motion.button>
                    <p className="text-center font-['DM_Sans'] text-xs text-[#8E8E8E]">
                      No card. No contract. Just show up.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
