import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Car, ArrowUp, ArrowUpRight } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Schedule', route: '#schedule' },
  { label: 'Coaches', route: '#coaches' },
  { label: 'Events', route: '#events' },
  { label: 'Gallery', route: '#gallery' },
  { label: 'Free Trial', route: '#free-trial' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', route: '#' },
  { label: 'Terms of Service', route: '#' },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/ironboxpune' },
  { label: 'YouTube', href: 'https://youtube.com/@ironboxpune' },
  { label: 'Strava', href: 'https://www.strava.com/clubs/ironboxpune' },
];

const HOURS = [
  { label: 'Member access — keycard entry', time: '24 / 7' },
  { label: 'Staffed — Mon to Sat', time: '06:00 – 21:00' },
  { label: 'Staffed — Sunday', time: '08:00 – 12:00' },
];

const PARKING = [
  'Free two-wheeler bays at the main gate',
  'Car parking in the north compound after 18:00',
  'Cycle racks and lockers by the front door',
];

function ColumnHeading({ children }) {
  return (
    <h3 className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.22em] text-[#FEE440] mb-5">
      {children}
    </h3>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const reduceMotion = useReducedMotion();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const colAnim = (i) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.4, delay: i * 0.08 },
        };

  return (
    <motion.footer
      initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="bg-[#23272B] text-white border-t-4 border-[#FEE440]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* CTA band */}
        <div className="py-16 md:py-20 flex flex-col md:flex-row md:items-end md:justify-between gap-10 border-b border-[#4A4E52]">
          <div>
            <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.28em] text-[#FEE440] mb-4">
              Ironbox CrossFit — Pune
            </p>
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white">
              The floor is open.
              <br />
              <span className="text-[#FEE440]">24/7.</span>
            </h2>
          </div>
          <motion.a
            href="#free-trial"
            whileHover={reduceMotion ? {} : { scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="inline-block shrink-0 bg-[#FEE440] text-[#23272B] font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm hover:brightness-105 transition-all duration-300 active:scale-95"
          >
            Start Your Free Week
          </motion.a>
        </div>

        {/* Contact + operational info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 py-14">
          <motion.div {...colAnim(0)}>
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.route}
                    className="font-['DM_Sans'] text-sm text-white/60 hover:text-[#FEE440] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...colAnim(1)}>
            <ColumnHeading>Contact</ColumnHeading>
            <ul className="space-y-4 font-['DM_Sans'] text-sm leading-relaxed">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#FEE440]" />
                <span className="text-white/70">
                  Unit 4, Gupta Compound, Mundhwa Industrial Area, Pune, Maharashtra 411036
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#FEE440]" />
                <a
                  href="tel:+919822011223"
                  className="text-white/70 hover:text-[#FEE440] transition-colors duration-200"
                >
                  +91 98220 11223
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#FEE440]" />
                <a
                  href="mailto:train@ironboxpune.in"
                  className="text-white/70 hover:text-[#FEE440] transition-colors duration-200"
                >
                  train@ironboxpune.in
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div {...colAnim(2)}>
            <ColumnHeading>Hours</ColumnHeading>
            <ul className="space-y-4">
              {HOURS.map((row) => (
                <li key={row.label} className="flex gap-3">
                  <Clock className="w-4 h-4 mt-1 shrink-0 text-[#FEE440]" />
                  <div>
                    <p className="font-['DM_Sans'] text-xs uppercase tracking-[0.12em] text-white/50">
                      {row.label}
                    </p>
                    <p className="font-['DM_Sans'] text-sm font-medium text-white mt-0.5">{row.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...colAnim(3)}>
            <ColumnHeading>Parking &amp; Access</ColumnHeading>
            <ul className="space-y-4">
              {PARKING.map((line) => (
                <li key={line} className="flex gap-3">
                  <Car className="w-4 h-4 mt-0.5 shrink-0 text-[#FEE440]" />
                  <span className="font-['DM_Sans'] text-sm text-white/70 leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="py-8 border-t border-[#4A4E52] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-['DM_Sans'] text-xs text-white/40 tracking-wide">
            © {year} Ironbox CrossFit, Pune. Built on concrete and chalk.
          </p>

          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.route}
                onClick={(e) => e.preventDefault()}
                className="font-['DM_Sans'] text-xs text-white/40 hover:text-[#FEE440] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.14em] text-white/60 hover:text-[#FEE440] transition-colors duration-200"
              >
                {social.label}
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="ml-2 p-2.5 rounded-sm border border-[#4A4E52] text-white/60 hover:text-[#FEE440] hover:border-[#FEE440] transition-colors duration-200"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
