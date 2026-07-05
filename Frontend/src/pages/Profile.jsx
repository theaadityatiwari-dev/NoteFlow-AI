import { useNavigate } from 'react-router-dom';
import { LuLogOut, LuCircleCheck, LuNotebookText, LuPin, LuArchive, LuTrash2 } from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../hooks/useNotes';
import { getInitials } from '../utils/Helper';
import './Profile.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const { stats } = useNotes();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const initials = getInitials(user?.name || '');
  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '—';

  return (
    <div className="profile-page">
      {/* Hero */}
      <div className="profile-hero">
        <div className="profile-hero__avatar">{initials || '?'}</div>
        <div className="profile-hero__info">
          <div className="profile-hero__name">{user?.name || '—'}</div>
          <div className="profile-hero__email">{user?.email || '—'}</div>
          <span className="profile-hero__badge">
            <LuCircleCheck size={11} />
            Active
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="profile-stats">
        <div className="profile-stat">
          <span className="profile-stat__value">{stats.total}</span>
          <span className="profile-stat__label"><LuNotebookText size={12} style={{display:'inline',marginRight:4}}/>Notes</span>
        </div>
        <div className="profile-stat">
          <span className="profile-stat__value">{stats.pinned}</span>
          <span className="profile-stat__label"><LuPin size={12} style={{display:'inline',marginRight:4}}/>Pinned</span>
        </div>
        <div className="profile-stat">
          <span className="profile-stat__value">{stats.archived}</span>
          <span className="profile-stat__label"><LuArchive size={12} style={{display:'inline',marginRight:4}}/>Archived</span>
        </div>
        <div className="profile-stat">
          <span className="profile-stat__value">{stats.trashed}</span>
          <span className="profile-stat__label"><LuTrash2 size={12} style={{display:'inline',marginRight:4}}/>Trash</span>
        </div>
      </div>

      {/* Account Info */}
      <div className="profile-section">
        <div className="profile-section__header">
          <span className="profile-section__title">Account</span>
        </div>
        <div className="profile-section__body">
          <div className="profile-row">
            <span className="profile-row__label">Full name</span>
            <span className="profile-row__value">{user?.name || '—'}</span>
          </div>
          <div className="profile-row">
            <span className="profile-row__label">Email</span>
            <span className="profile-row__value">{user?.email || '—'}</span>
          </div>
          <div className="profile-row">
            <span className="profile-row__label">Member since</span>
            <span className="profile-row__value">{joined}</span>
          </div>
          <div className="profile-row">
            <span className="profile-row__label">User ID</span>
            <span className="profile-row__value" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)' }}>
              {user?.id || user?._id || '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Sign out */}
      <div className="profile-section">
        <div className="profile-section__body">
          <button
            type="button"
            className="profile-logout-btn"
            id="profile-logout-btn"
            onClick={handleLogout}
          >
            <LuLogOut size={16} />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}