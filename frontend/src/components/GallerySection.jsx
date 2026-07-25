import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

import boxWorkout from '../assets/crossfit_box_workout.jpg';
import trainingClass from '../assets/crossfit_training_class.jpg';
import barbellRack from '../assets/gym_barbell_rack_concrete.jpg';
import coachPortrait from '../assets/gym_coach_portrait.jpg';
import membersGroup from '../assets/gym_members_group_photo.jpg';
import gymFloor from '../assets/industrial_crossfit_gym_floor.jpg';
import kettlebell from '../assets/kettlebell_workout_gym.jpg';

const PHOTOS = [
  { src: membersGroup, caption: 'Saturday crew, post-WOD', tag: 'Community', span: 'md:col-span-2 md:row-span-2' },
  { src: boxWorkout, caption: '5:30 AM class putting in work', tag: 'Training', span: '' },
  { src: kettlebell, caption: 'Kettlebell endurance piece', tag: 'WOD', span: '' },
  { src: gymFloor, caption: 'The floor — 6,000 sq ft of concrete', tag: 'The Box', span: 'md:col-span-2' },
  { src: trainingClass, caption: 'Coach-led strength cycle', tag: 'Coaching', span: '' },
  { src: barbellRack, caption: 'Iron on concrete', tag: 'The Box', span: '' },
  { src: coachPortrait, caption: 'Head coach, on the floor daily', tag: 'Coaching', span: '' },
];

export default function GallerySection() {
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i == null ? i : (i + dir + PHOTOS.length) % PHOTOS.length)),
    []
  );

  useEffect(() => {
    if (active == null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, step]);

  return (
    <section id="gallery" className="bg-[#23272B] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 flex items-center gap-2 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.18em] text-[#FEE440]">
              <Camera className="h-4 w-4" /> The Community
            </p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white md:text-5xl">
              Sweat, Chalk &amp; Real People
            </h2>
          </div>
          <p className="max-w-md font-['DM_Sans'] text-sm leading-relaxed text-[#B9BDC1] md:text-base">
            No stock photos. Every frame is shot inside the box — members, coaches, and the concrete they train on.
          </p>
        </motion.div>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {PHOTOS.map((photo, i) => (
            <motion.button
              key={photo.src + i}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: (i % 4) * 0.06 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-md border border-[#4A4E52] bg-[#17191C] text-left shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-200 hover:border-[#FEE440] focus:outline-none focus:ring-2 focus:ring-[#FEE440] focus:ring-offset-2 focus:ring-offset-[#23272B] ${photo.span}`}
              aria-label={`Open photo: ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#17191C]/85 px-4 py-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="font-['DM_Sans'] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FEE440]">
                  {photo.tag}
                </p>
                <p className="mt-0.5 font-['DM_Sans'] text-sm font-medium text-white">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active != null && PHOTOS[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17191C]/95 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute right-5 top-5 rounded-md border border-[#4A4E52] p-2 text-white transition-colors duration-200 hover:border-[#FEE440] hover:text-[#FEE440]"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-md border border-[#4A4E52] p-2 text-white transition-colors duration-200 hover:border-[#FEE440] hover:text-[#FEE440] md:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-[#4A4E52] p-2 text-white transition-colors duration-200 hover:border-[#FEE440] hover:text-[#FEE440] md:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl"
            >
              <img
                src={PHOTOS[active].src}
                alt={PHOTOS[active].caption}
                className="max-h-[75vh] w-auto rounded-md border border-[#4A4E52] object-contain shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              />
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-['DM_Sans'] text-sm font-medium text-white">
                  {PHOTOS[active].caption}
                </span>
                <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.18em] text-[#FEE440]">
                  {active + 1} / {PHOTOS.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
