import { motion } from 'framer-motion';
import { getGreeting, formatFullDate } from '../../../utils/Helper';
import '../WelcomeBanner.css';

export default function WelcomeBanner({ name = 'Alex' }) {
  return (
    <motion.section
      className="welcome-banner"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="welcome-banner__blob welcome-banner__blob--a floating-blob" aria-hidden="true" />
      <span className="welcome-banner__blob welcome-banner__blob--b floating-blob" aria-hidden="true" />
      <div className="welcome-banner__content">
        <span className="text-eyebrow">{formatFullDate()}</span>
        <h2>{getGreeting()}, {name}.</h2>
        <p>You have a clear runway today — pick up where you left off or start something new.</p>
      </div>
    </motion.section>
  );
}