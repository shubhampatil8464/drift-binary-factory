import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Schedule', hash: '#schedule' },
  { label: 'Coaches', hash: '#coaches' },
  { label: 'Events', hash: '#events' },
  { label: 'Gallery', hash: '#gallery' },
];

// Rendered as the nav's primary CTA (last entry of spec.nav_links, same label/route).
const CTA_LINK = { label: 'Free Trial', hash: '#free-trial' };

const ALL_TARGETS = [...NAV_LINKS, CTA_LINK];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = '';
      for (const { hash } of ALL_TARGETS) {
        const el = document.getElementById(hash.slice(1));
        if (el && el.getBoundingClientRect().top <= 140) current = hash.slice(1);
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const goTo = useCallback((hash) => {
    setMenuOpen(false);
    document.body.style.overflow = '';
    const el = document.getElementById(hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.history?.replaceState) window.history.replaceState(null, '', hash);
    }
  }, []);

  const goHome = useCallback(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history?.replaceState) window.history.replaceState(null, '', window.location.pathname);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-[#4A4E52] bg-[#23272B]/95 shadow-[0_4px_12px_rgba(0,0,0,0.15)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
        {/* Wordmark */}
        <button
          type="button"
          onClick={goHome}
          aria-label="Back to top"
          className="group flex items-center gap-3"
        >
          <span className="h-3 w-3 shrink-0 bg-[#FEE440] transition-transform duration-300 group-hover:rotate-90" />
          <span className="font-['Cormorant_Garamond'] text-2xl font-bold leading-none tracking-wide text-white md:text-[1.75rem]">
            IRON<span className="text-[#FEE440]">BOX</span>
          </span>
          <span className="hidden font-['DM_Sans'] text-[0.6rem] font-medium uppercase tracking-[0.3em] text-white/50 transition-colors duration-200 group-hover:text-[#FEE440] sm:block">
            CrossFit · Pune
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.hash.slice(1);
            return (
              <a
                key={link.hash}
                href={link.hash}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(link.hash);
                }}
                className={`relative font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-200 ${
                  isActive ? 'text-[#FEE440]' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#FEE440]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <motion.a
            href={CTA_LINK.hash}
            onClick={(e) => {
              e.preventDefault();
              goTo(CTA_LINK.hash);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="hidden items-center rounded-sm bg-[#FEE440] px-8 py-3 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-[#23272B] transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(254,228,64,0.4)] lg:inline-flex"
          >
            {CTA_LINK.label}
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="rounded-sm border border-white/20 p-2 text-white transition-colors duration-200 hover:border-[#FEE440] hover:text-[#FEE440] lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#23272B] lg:hidden"
          >
            <div className="flex h-full flex-col px-8 pb-10 pt-24">
              <nav className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.hash}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.3 }}
                    onClick={() => goTo(link.hash)}
                    className="group flex items-baseline gap-4 border-b border-[#4A4E52]/60 py-5 text-left"
                  >
                    <span className="font-['DM_Sans'] text-xs font-medium tracking-[0.3em] text-[#FEE440]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-['Cormorant_Garamond'] text-4xl font-bold transition-colors duration-200 group-hover:text-[#FEE440] ${
                        activeId === link.hash.slice(1) ? 'text-[#FEE440]' : 'text-white'
                      }`}
                    >
                      {link.label}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <motion.a
                href={CTA_LINK.hash}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.3 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(CTA_LINK.hash);
                }}
                className="mt-8 inline-flex w-full items-center justify-center rounded-sm bg-[#FEE440] px-8 py-4 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.2em] text-[#23272B]"
              >
                {CTA_LINK.label}
              </motion.a>

              <div className="mt-auto flex items-center gap-2 text-white/50">
                <MapPin size={14} className="shrink-0 text-[#FEE440]" />
                <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.25em]">
                  Pune · Open 24/7
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
