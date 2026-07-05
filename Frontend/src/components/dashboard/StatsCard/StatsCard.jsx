import { motion } from 'framer-motion';
import './StatsCard.css';

export default function StatsCard({ icon: Icon, label, value, accent = 'primary', index = 0 }) {
  return (
    <motion.div
      className={`stats-card glass stats-card--${accent}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className="stats-card__icon-wrap"><Icon size={18} aria-hidden="true" /></div>
      <div className="stats-card__meta">
        <span className="stats-card__value text-mono">{value}</span>
        <span className="stats-card__label text-tertiary">{label}</span>
      </div>
    </motion.div>
  );
}