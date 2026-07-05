import { getInitials } from '../../../../utils/Helper';
import './Avatar.css';

const SIZES = { sm: 32, md: 40, lg: 56 };

export default function Avatar({ src, name = '', size = 'md', className = '', status }) {
  const dimension = SIZES[size] || SIZES.md;

  return (
    <span className={`avatar${className ? ` ${className}` : ''}`} style={{ width: dimension, height: dimension }}>
      {src ? (
        <img src={src} alt={name} className="avatar__image" />
      ) : (
        <span className="avatar__fallback" aria-hidden="true">
          {getInitials(name) || '?'}
        </span>
      )}
      {status && <span className={`avatar__status avatar__status--${status}`} />}
      <span className="sr-only">{name}</span>
    </span>
  );
}