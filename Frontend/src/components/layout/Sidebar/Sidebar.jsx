import { useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LuLayoutDashboard, LuNotebookText, LuArchive, LuTrash2,
  LuSparkles, LuSettings, LuLogOut, LuChevronsLeft, LuChevronsRight, LuX,
} from 'react-icons/lu';
import Avatar from '../../common/ThemeToggle/Avatar/Avatar';
import { useAuth } from '../../../context/AuthContext';
import { getInitials } from '../../../utils/Helper';
import './Slidebar.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard',   icon: LuLayoutDashboard },
  { to: '/notes',     label: 'Notes',       icon: LuNotebookText },
  { to: '/archive',   label: 'Archive',     icon: LuArchive },
  { to: '/trash',     label: 'Trash',       icon: LuTrash2 },
  { to: '/assistant', label: 'AI Assistant',icon: LuSparkles },
];

export default function Sidebar({ isCollapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <motion.aside
      className={`sidebar glass-strong${isCollapsed ? ' is-collapsed' : ''}${isMobileOpen ? ' is-mobile-open' : ''}`}
      aria-label="Primary navigation"
    >
      <div className="sidebar__top">
        <div className="sidebar__logo">
          <span className="sidebar__logo-mark flow-ribbon" aria-hidden="true" />
          {!isCollapsed && <span className="sidebar__logo-text">NoteFlow</span>}
        </div>
        <button type="button" className="sidebar__close-mobile" onClick={onCloseMobile} aria-label="Close navigation">
          <LuX size={18} />
        </button>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={isCollapsed ? label : undefined}
            className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="sidebar__active-indicator flow-ribbon"
                    transition={{ type: 'spring', stiffness: 480, damping: 38 }}
                  />
                )}
                <Icon size={18} className="sidebar__link-icon" aria-hidden="true" />
                {!isCollapsed && <span className="sidebar__link-label">{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <NavLink
          to="/settings"
          title={isCollapsed ? 'Settings' : undefined}
          className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
        >
          <LuSettings size={18} className="sidebar__link-icon" aria-hidden="true" />
          {!isCollapsed && <span className="sidebar__link-label">Settings</span>}
        </NavLink>

        <button
          type="button"
          className="sidebar__link sidebar__logout"
          title={isCollapsed ? 'Log out' : undefined}
          onClick={handleLogout}
        >
          <LuLogOut size={18} className="sidebar__link-icon" aria-hidden="true" />
          {!isCollapsed && <span className="sidebar__link-label">Log out</span>}
        </button>

        {user && (
          <div className="sidebar__profile">
            <Avatar name={user.name || ''} size="sm" />
            {!isCollapsed && (
              <div className="sidebar__profile-meta">
                <span className="sidebar__profile-name">{user.name}</span>
                <span className="sidebar__profile-email text-tertiary">{user.email}</span>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          className="sidebar__collapse-toggle"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <LuChevronsRight size={16} /> : <LuChevronsLeft size={16} />}
        </button>
      </div>
    </motion.aside>
  );
}