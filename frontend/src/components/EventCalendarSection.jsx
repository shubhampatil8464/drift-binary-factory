import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, Check, ArrowRight } from 'lucide-react';
import communityImg from '../assets/gym_members_group_photo.jpg';

// Dates are generated relative to "today" so the calendar always reads as live.
function dateParts(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return {
    day: String(d.getDate()).padStart(2, '0'),
    month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    weekday: d.toLocaleString('en-US', { weekday: 'long' }).toUpperCase(),
  };
}

function buildEvents() {
  return [
    {
      id: 'murph',
      featured: true,
      title: 'MURPH — Hero WOD',
      category: 'Community WOD',
      offset: 9,
      time: '9:00 AM – 11:00 AM',
      location: 'Main Floor · The Box, Pune',
      spots: 40,
      blurb:
        '1 mile run. 100 pull-ups. 200 push-ups. 300 air squats. 1 mile run. Scaled for every level — the whole box shows up for this one.',
    },
    { id: 'throwdown', title: 'Saturday Partner Throwdown', category: 'Competition', offset: 5, time: '8:00 AM', location: 'The Box, Pune', spots: 16 },
    { id: 'mobility', title: 'Mobility & Recovery Lab', category: 'Workshop', offset: 7, time: '6:30 PM', location: 'The Box, Pune', spots: 12 },
    { id: 'friend', title: 'Bring-a-Friend Friday', category: 'Community', offset: 12, time: '7:00 AM', location: 'The Box, Pune', spots: 20 },
    { id: 'oly', title: 'Olympic Lifting Seminar', category: 'Seminar', offset: 16, time: '10:00 AM', location: 'The Box, Pune', spots: 10 },
  ];
}

export default function EventCalendarSection() {
  const events = buildEvents();
  const featured = events.find((e) => e.featured) ?? events[0];
  const upcoming = events.filter((e) => e.id !== featured.id);
  const [reserved, setReserved] = useState({});

  const toggleRsvp = (id) => setReserved((prev) => ({ ...prev, [id]: !prev[id] }));

  const scrollToTrial = () => {
    const el = document.getElementById('free-trial');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const fd = dateParts(featured.offset);

  return (
    <section id="events" className="relative bg-[#23272B] py-24 overflow-hidden">
      {/* industrial hazard tape strip */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{ background: 'repeating-linear-gradient(45deg, #FEE440 0 14px, transparent 14px 28px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 border border-[#FEE440]/50 text-[#FEE440] text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full font-['DM Sans']">
              <Calendar size={12} /> Community Calendar
            </span>
            <h2 className="mt-4 font-['Cormorant Garamond'] text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              Life at the Box
            </h2>
          </div>
          <p className="max-w-sm text-white/60 font-['DM Sans'] leading-relaxed md:text-right">
            Hero WODs, throwdowns, workshops, and post-WOD hangs. The Pune crew trains hard — and hangs harder.
          </p>
        </motion.div>

        {/* Bento grid: featured event + stacked upcoming list */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-4">
          {/* Featured event tile */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-md min-h-[460px] flex shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
          >
            <img
              src={communityImg}
              alt="Members training together at the box"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

            {/* Date block */}
            <div className="absolute top-5 left-5 bg-[#FEE440] text-[#23272B] rounded-md px-4 py-2.5 text-center shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
              <div className="font-['Cormorant Garamond'] text-3xl font-bold leading-none">{fd.day}</div>
              <div className="font-['DM Sans'] text-[10px] font-semibold tracking-[0.2em] mt-1">{fd.month}</div>
            </div>

            <div className="relative mt-auto p-7 md:p-9 w-full">
              <span className="inline-block bg-[#FEE440] text-[#23272B] text-[11px] font-semibold uppercase tracking-[0.15em] px-3 py-1 rounded-full font-['DM Sans']">
                {featured.category}
              </span>
              <h3 className="mt-3 font-['Cormorant Garamond'] text-4xl md:text-5xl font-bold text-white leading-[1.05]">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-lg text-white/75 font-['DM Sans'] leading-relaxed">{featured.blurb}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70 font-['DM Sans']">
                <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#FEE440]" /> {fd.weekday} · {featured.time}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-[#FEE440]" /> {featured.location}</span>
                <span className="inline-flex items-center gap-1.5"><Users size={14} className="text-[#FEE440]" /> {featured.spots - (reserved[featured.id] ? 1 : 0)} spots left</span>
              </div>
              <motion.button
                type="button"
                onClick={() => toggleRsvp(featured.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`mt-6 inline-flex items-center gap-2 px-8 py-3 rounded-md font-semibold font-['DM Sans'] transition-all duration-300 ${
                  reserved[featured.id]
                    ? 'bg-white text-[#23272B]'
                    : 'bg-[#FEE440] text-[#23272B] hover:brightness-105'
                }`}
              >
                {reserved[featured.id] ? (<><Check size={16} /> You’re on the List</>) : 'Reserve a Spot'}
              </motion.button>
            </div>
          </motion.article>

          {/* Upcoming events stack */}
          <div className="flex flex-col gap-4">
            {upcoming.map((e, i) => {
              const d = dateParts(e.offset);
              const isIn = !!reserved[e.id];
              return (
                <motion.article
                  key={e.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, ease: 'easeOut', delay: i * 0.06 }}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-4 rounded-md bg-[#2B2F34] border border-white/10 p-4 md:p-5 hover:border-[#FEE440]/60 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-300"
                >
                  <div className="shrink-0 w-16 py-2 rounded-sm bg-white/5 border border-white/10 flex flex-col items-center justify-center">
                    <span className="font-['Cormorant Garamond'] text-2xl font-bold text-[#FEE440] leading-none">{d.day}</span>
                    <span className="font-['DM Sans'] text-[10px] font-semibold tracking-[0.2em] text-white/50 mt-1">{d.month}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-['DM Sans'] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                      {e.category} · {d.weekday} · {e.time}
                    </p>
                    <h4 className="font-['Cormorant Garamond'] text-xl font-bold text-white leading-tight truncate mt-0.5">
                      {e.title}
                    </h4>
                    <p className="mt-1 flex items-center gap-3 text-xs text-white/50 font-['DM Sans']">
                      <span className="inline-flex items-center gap-1"><MapPin size={11} /> {e.location}</span>
                      <span className="inline-flex items-center gap-1"><Users size={11} /> {e.spots - (isIn ? 1 : 0)} left</span>
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => toggleRsvp(e.id)}
                    whileTap={{ scale: 0.95 }}
                    className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-md border font-['DM Sans'] transition-all duration-300 ${
                      isIn
                        ? 'bg-[#FEE440] border-[#FEE440] text-[#23272B]'
                        : 'border-[#FEE440]/70 text-[#FEE440] hover:bg-[#FEE440]/10'
                    }`}
                  >
                    {isIn ? (<><Check size={13} /> In</>) : 'RSVP'}
                  </motion.button>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mt-4 rounded-md bg-[#FEE440] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
        >
          <div>
            <p className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-[#23272B]/60">
              First time here?
            </p>
            <h3 className="mt-1 font-['Cormorant Garamond'] text-2xl md:text-3xl font-bold text-[#23272B]">
              Every event is free during your trial week.
            </h3>
          </div>
          <motion.button
            type="button"
            onClick={scrollToTrial}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="inline-flex items-center gap-2 bg-[#23272B] text-white px-8 py-3 rounded-md font-semibold font-['DM Sans'] transition-all duration-300 hover:brightness-110"
          >
            Start Your Free Week <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
