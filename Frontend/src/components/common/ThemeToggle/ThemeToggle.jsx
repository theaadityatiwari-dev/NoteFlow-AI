import { motion } from 'framer-motion';
import { LuSun, LuMoon, LuMonitor } from 'react-icons/lu';
import { useTheme } from '../../../hooks/useTheme';
import { THEMES } from '../../../utils/Constant';
import './ThemeToggle.css';

const OPTIONS = [
  { value: THEMES.LIGHT, icon: LuSun, label: 'Light theme' },
  { value: THEMES.DARK, icon: LuMoon, label: 'Dark theme' },
  { value: THEMES.AUTO, icon: LuMonitor, label: 'Match system theme' },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle glass" role="radiogroup" aria-label="Theme preference">
      {OPTIONS.map(({ value, icon: Icon, label }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            className={`theme-toggle__option${isActive ? ' is-active' : ''}`}
            onClick={() => setTheme(value)}
          >
            {isActive && (
              <motion.span
                layoutId="theme-toggle-indicator"
                className="theme-toggle__indicator"
                transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              />
            )}
            <Icon size={15} className="theme-toggle__icon" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}