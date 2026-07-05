import { useState } from 'react';
import { LuSearch, LuX } from 'react-icons/lu';
import './SearchBar.css';

export default function SearchBar({ placeholder = 'Search...', value, onChange }) {
  const [internalValue, setInternalValue] = useState('');
  const isControlled = value !== undefined;
  const query = isControlled ? value : internalValue;

  const handleChange = (event) => {
    const next = event.target.value;
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const handleClear = () => {
    if (!isControlled) setInternalValue('');
    onChange?.('');
  };

  return (
    <div className="search-bar glass">
      <LuSearch size={16} className="search-bar__icon" aria-hidden="true" />
      <input
        type="text"
        className="search-bar__input"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        aria-label={placeholder}
      />
      {query ? (
        <button type="button" className="search-bar__clear" onClick={handleClear} aria-label="Clear search">
          <LuX size={14} />
        </button>
      ) : (
        <kbd className="search-bar__shortcut">⌘K</kbd>
      )}
    </div>
  );
}