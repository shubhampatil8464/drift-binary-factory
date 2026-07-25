import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import WODTicker from '../components/WODTicker';
import ClassScheduleSection from '../components/ClassScheduleSection';
import CoachProfilesSection from '../components/CoachProfilesSection';
import EventCalendarSection from '../components/EventCalendarSection';
import GallerySection from '../components/GallerySection';
import FreeTrialForm from '../components/FreeTrialForm';
import LocationMapSection from '../components/LocationMapSection';
import Footer from '../components/Footer';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

export default function Home() {
  return (
    <div className="bg-[#23272B] text-white font-['DM_Sans']">
      <Header />

      <HeroSection />

      <motion.div {...fadeUp}>
        <WODTicker />
      </motion.div>

      <motion.div id="schedule" {...fadeUp}>
        <ClassScheduleSection />
      </motion.div>

      <motion.div id="coaches" {...fadeUp}>
        <CoachProfilesSection />
      </motion.div>

      <motion.div id="events" {...fadeUp}>
        <EventCalendarSection />
      </motion.div>

      <motion.div id="gallery" {...fadeUp}>
        <GallerySection />
      </motion.div>

      <motion.div id="free-trial" {...fadeUp}>
        <FreeTrialForm />
      </motion.div>

      <motion.div {...fadeUp}>
        <LocationMapSection />
      </motion.div>

      <Footer />
    </div>
  );
}
