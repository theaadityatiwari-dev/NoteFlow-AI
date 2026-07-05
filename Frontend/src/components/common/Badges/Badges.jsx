import './Badges.css';

export default function Badge({ children, variant = 'neutral', icon: Icon }) {
  return (
    <span className={`badge badge--${variant}`}>
      {Icon && <Icon size={12} aria-hidden="true" />}
      {children}
    </span>
  );
}