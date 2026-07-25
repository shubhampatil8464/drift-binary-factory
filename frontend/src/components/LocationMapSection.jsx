import { motion } from 'framer-motion';
import { MapPin, Car, Clock, KeyRound, Bus, Navigation } from 'lucide-react';

const GYM = {
  address: 'Survey No. 92/3, Baner Road',
  area: 'Baner, Pune, Maharashtra 411045',
  landmark: 'Opposite Balewadi Stadium, next to the yellow gate',
  lat: 18.559,
  lng: 73.7868,
};

const MAP_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=73.7668%2C18.5490%2C73.8068%2C18.5690&layer=mapnik&marker=18.5590%2C73.7868';
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${GYM.lat},${GYM.lng}`;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const tile = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

function TileLabel({ icon: IconComponent, children }) {
  const Icon = IconComponent;
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#FEE440] text-[#23272B]">
        {Icon && <Icon className="h-4 w-4" strokeWidth={2.5} />}
      </span>
      <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#FEE440]">
        {children}
      </span>
    </div>
  );
}

export default function LocationMapSection() {
  return (
    <section id="location" className="relative bg-[#1B1E21] py-24">
      {/* gritty industrial stripe texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cpath d='M0 24L24 0' stroke='%23ffffff' stroke-width='1'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header — left aligned, brutalist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 max-w-2xl"
        >
          <span className="mb-4 inline-block border-l-4 border-[#FEE440] pl-3 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#FEE440]">
            Location &amp; Access
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white sm:text-5xl">
            Find the Box in Pune
          </h2>
          <p className="mt-4 font-['DM_Sans'] text-base leading-relaxed text-[#A6A9AC]">
            Tucked into a converted warehouse on Baner Road — easy to reach, hard to leave.
            Free parking on site, 24/7 member access.
          </p>
        </motion.div>

        {/* Bento grid — unequal tiles */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* Map tile — large, spans 2 cols x 2 rows */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="relative overflow-hidden rounded-md border border-[#4A4E52] bg-[#23272B] shadow-[6px_6px_0_rgba(0,0,0,0.35)] md:col-span-2 lg:row-span-2"
          >
            <div className="relative h-[320px] w-full sm:h-[420px] lg:h-full lg:min-h-[520px]">
              <iframe
                title="Map — gym location in Baner, Pune"
                src={MAP_EMBED}
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
                style={{ filter: 'invert(0.92) hue-rotate(180deg) grayscale(0.25) contrast(0.95)' }}
              />
              {/* caption bar */}
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-[#4A4E52] bg-[#23272B]/95 px-5 py-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#FEE440]" strokeWidth={2.5} />
                  <span className="font-['DM_Sans'] text-sm font-medium text-white">
                    {GYM.address}, {GYM.area}
                  </span>
                </div>
                <motion.a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FEE440] px-6 py-2.5 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.08em] text-[#23272B] shadow-[4px_4px_0_rgba(0,0,0,0.4)] transition-all duration-300 hover:brightness-105"
                >
                  <Navigation className="h-4 w-4" strokeWidth={2.5} />
                  Get Directions
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Address tile */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="rounded-md border border-[#4A4E52] bg-[#23272B] p-6 shadow-[6px_6px_0_rgba(0,0,0,0.35)]"
          >
            <TileLabel icon={MapPin}>Address</TileLabel>
            <p className="mt-4 font-['Cormorant_Garamond'] text-2xl font-bold leading-snug text-white">
              {GYM.address}
            </p>
            <p className="mt-1 font-['DM_Sans'] text-sm font-medium text-[#A6A9AC]">{GYM.area}</p>
            <p className="mt-4 border-t border-[#4A4E52] pt-4 font-['DM_Sans'] text-sm leading-relaxed text-[#A6A9AC]">
              {GYM.landmark}. Look for the charcoal roller door with the safety-yellow frame.
            </p>
          </motion.div>

          {/* Parking tile */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="rounded-md border border-[#4A4E52] bg-[#23272B] p-6 shadow-[6px_6px_0_rgba(0,0,0,0.35)]"
          >
            <TileLabel icon={Car}>Parking</TileLabel>
            <p className="mt-4 font-['Cormorant_Garamond'] text-2xl font-bold leading-snug text-white">
              Free on-site parking
            </p>
            <ul className="mt-3 space-y-2 font-['DM_Sans'] text-sm leading-relaxed text-[#A6A9AC]">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FEE440]" />
                40+ four-wheeler bays inside the compound
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FEE440]" />
                Dedicated two-wheeler stand near the main entrance
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FEE440]" />
                Overflow lot open after 6 PM in the adjacent yard
              </li>
            </ul>
          </motion.div>

          {/* Access tile — spans 2 cols */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="rounded-md border border-[#4A4E52] bg-[#23272B] p-6 shadow-[6px_6px_0_rgba(0,0,0,0.35)] md:col-span-2"
          >
            <TileLabel icon={KeyRound}>24/7 Member Access</TileLabel>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-['Cormorant_Garamond'] text-2xl font-bold text-white">
                  Train on your schedule
                </p>
                <p className="mt-2 font-['DM_Sans'] text-sm leading-relaxed text-[#A6A9AC]">
                  Members get keycard entry round the clock, every day of the year. Early birds
                  and night lifters welcome.
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#FEE440]" strokeWidth={2.5} />
                  <span className="font-['DM_Sans'] text-sm font-medium text-white">
                    Staffed &amp; coached: 5:30 AM – 10:00 PM
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <KeyRound className="h-4 w-4 shrink-0 text-[#FEE440]" strokeWidth={2.5} />
                  <span className="font-['DM_Sans'] text-sm font-medium text-white">
                    Keycard access: 24 hours, 7 days
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FEE440]" strokeWidth={2.5} />
                  <span className="font-['DM_Sans'] text-sm font-medium text-white">
                    Drop-ins: ring the yellow bell at Gate B
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Transit tile */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="rounded-md border border-[#4A4E52] bg-[#23272B] p-6 shadow-[6px_6px_0_rgba(0,0,0,0.35)]"
          >
            <TileLabel icon={Bus}>Getting Here</TileLabel>
            <p className="mt-4 font-['DM_Sans'] text-sm leading-relaxed text-[#A6A9AC]">
              5 minutes from Balewadi Stadium. PMPML buses along Baner Road halt at Balewadi
              Phata — a 2-minute walk to the box. Cab drop-off point right at the yellow gate.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
