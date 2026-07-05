import { motion } from 'framer-motion';
import { LuFilePlus, LuSparkles, LuMic, LuFolderPlus } from 'react-icons/lu';
import './QuickActions.css';

const ACTIONS = [
  { label: 'New note',   icon: LuFilePlus,   accent: 'primary',   key: 'new' },
  { label: 'Ask AI',     icon: LuSparkles,   accent: 'secondary', key: 'ai' },
  { label: 'Voice note', icon: LuMic,        accent: 'success',   key: 'voice' },
  { label: 'New folder', icon: LuFolderPlus, accent: 'neutral',   key: 'folder' },
];

export default function QuickActions({ onNewNote }) {
  return (
    <div className="quick-actions">
      {ACTIONS.map(({ label, icon: Icon, accent, key }, index) => (
        <motion.button
          key={key}
          type="button"
          className={`quick-actions__item glass quick-actions__item--${accent}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={key === 'new' ? onNewNote : undefined}
        >
          <span className="quick-actions__icon-wrap"><Icon size={17} aria-hidden="true" /></span>
          <span>{label}</span>
        </motion.button>
      ))}
    </div>
  );
}