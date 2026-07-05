import { useEffect, useState } from 'react';
import './PageTransition.css';

export default function PageTransition({ children, locationKey }) {
  const [key, setKey] = useState(locationKey);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (key !== locationKey) {
      setAnimating(true);
      const timer = setTimeout(() => {
        setKey(locationKey);
        setAnimating(false);
      }, 50); // tiny delay to force re-render
      return () => clearTimeout(timer);
    }
  }, [locationKey, key]);

  return (
    <div 
      key={key} 
      className={`page-transition ${animating ? 'is-animating' : ''}`}
    >
      {children}
    </div>
  );
}