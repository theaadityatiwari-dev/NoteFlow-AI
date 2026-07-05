import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './Dropdown.css';

export default function Dropdown({ trigger, items, align = 'left' }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div className="dropdown" ref={containerRef}>
      <button
        type="button"
        className="dropdown__trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {trigger}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`dropdown__menu glass-strong dropdown__menu--${align}`}
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {items.map(({ label, icon: Icon, onClick, to, danger }) => {
              const content = (
                <>
                  {Icon && <Icon size={16} aria-hidden="true" />}
                  <span>{label}</span>
                </>
              );
              const className = `dropdown__item${danger ? ' is-danger' : ''}`;

              if (to) {
                return (
                  <Link key={label} to={to} className={className} role="menuitem" onClick={() => setIsOpen(false)}>
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={label}
                  type="button"
                  className={className}
                  role="menuitem"
                  onClick={() => {
                    onClick?.();
                    setIsOpen(false);
                  }}
                >
                  {content}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}