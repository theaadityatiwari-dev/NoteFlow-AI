import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LuMenu, LuBell, LuLogOut, LuUser, LuSettings } from 'react-icons/lu';
import SearchBar from '../../../common/SearchBar/SearchBar';
import ThemeToggle from '../../../common/ThemeToggle/ThemeToggle';
import Avatar from '../../../common/ThemeToggle/Avatar/Avatar';
import Dropdown from '../../../common/Dropdown/Dropdown';
import { useAuth } from '../../../../context/AuthContext';
import './Navbar.css';

export default function Navbar({ onToggleSidebarMobile }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [hasUnread, setHasUnread] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar glass">
      <button type="button" className="navbar__menu-btn" onClick={onToggleSidebarMobile} aria-label="Open navigation">
        <LuMenu size={20} />
      </button>

      <div className="navbar__search">
        <SearchBar placeholder="Search notes, tags, and more…" />
      </div>

      <div className="navbar__actions">
        <button
          type="button"
          className="navbar__icon-btn"
          aria-label="Notifications"
          onClick={() => setHasUnread(false)}
        >
          <LuBell size={18} />
          {hasUnread && <span className="navbar__notif-dot" aria-hidden="true" />}
        </button>

        <ThemeToggle />

        <Dropdown
          align="right"
          trigger={<Avatar name={user?.name || ''} size="sm" className="navbar__avatar-trigger" />}
          items={[
            { label: 'Profile', icon: LuUser, to: '/profile' },
            { label: 'Settings', icon: LuSettings, to: '/settings' },
            { label: 'Log out', icon: LuLogOut, danger: true, onClick: handleLogout },
          ]}
        />
      </div>
    </header>
  );
}