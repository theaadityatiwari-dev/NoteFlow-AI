import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LuPlus } from 'react-icons/lu';
import './FloatingActionButton.css';

export default function FloatingActionButton({ onClick }) {
  const buttonRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const rect = buttonRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.3, y: y * 0.3 });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      className="fab flow-ribbon"
      aria-label="Create new note"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      whileTap={{ scale: 0.92 }}
    >
      <LuPlus size={24} />
    </motion.button>
  );
}